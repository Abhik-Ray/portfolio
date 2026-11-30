import { Card } from "./ui/card";

import { getImagePath } from "@/lib/getImagePath";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect } from "react";

// Typewriter component for typing effect
const TypewriterText = ({
  text,
  delay = 0,
  className = "",
  speed = 0.03,
}: {
  text: string;
  delay?: number;
  className?: string;
  speed?: number;
}) => {
  // Visitors who ask for reduced motion get the full text immediately.
  const reduceMotion = useReducedMotion();
  // The visible text is a motion value, so typing updates the DOM without re-rendering React.
  const count = useMotionValue(reduceMotion ? text.length : 0);
  const shown = useTransform(count, (v) => text.slice(0, Math.round(v)));

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(count, text.length, {
      delay,
      duration: text.length * speed,
      ease: "linear",
    });
    return () => controls.stop();
  }, [count, text.length, delay, speed, reduceMotion]);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Invisible full text reserves the final width so nothing shifts while typing */}
      <span aria-hidden="true" className="invisible">{text}</span>
      <motion.span aria-hidden="true" className="absolute inset-0 whitespace-pre">{shown}</motion.span>
    </span>
  );
};

export default function Hero() {
  return (
    <section id="hero" className="w-full sm:w-auto">
      <motion.div
        className={
          "flex justify-center items-center w-full sm:w-auto"
        }
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
      >
        <Card className="bg-slate-900 border-2 border-cyan-400 rounded-none relative p-6 sm:p-8 w-full sm:w-auto sm:min-w-96 max-w-2xl hero-card">
          {/* Header section */}
          <div className="mb-6">
            <div className="text-cyan-400 text-base font-bold mb-1">
              DATA
            </div>
          </div>

          {/* Scan results with image */}
          <div className="mb-6 flex items-start gap-8">
            <div className="flex-1">
              <div className="text-gray-400 text-sm">
                SCAN RESULTS
              </div>
              {/* The page's only h1. Lines type back to back: each delay ≈ previous delay + its length × speed. Done by ~2.5s. */}
              <h1 className="text-yellow-400 text-2xl font-bold mb-2">
                <TypewriterText text="ABHIK RAY" delay={0.2} />
              </h1>
              <div className="text-gray-400 text-sm">
                AFFILIATION
              </div>
              <div className="text-cyan-400 text-base mb-4">
                <TypewriterText text="ARCADIS" delay={0.55} />
              </div>
            </div>

            {/* Profile Image */}
            <div className="shrink-0">
              <motion.div
                className="w-24 h-32 border-2 border-cyan-400 overflow-hidden"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                transition={{
                  delay: 0.2,
                  duration: 1,
                  ease: "easeInOut"
                }}
              >
                <img
                  src={getImagePath("/profile.webp")}
                  alt="Abhik Ray Profile"
                  width={96}
                  height={128}
                  className="w-full h-full object-cover filter grayscale contrast-125 brightness-60"
                />
              </motion.div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex items-start gap-8">
            <div>
              <div className="text-gray-300 text-base font-bold mb-2">
                INFO
              </div>
            </div>
            <div className="flex-1">
              <div className="text-cyan-400 text-base text-right leading-relaxed">
                <TypewriterText text="Full Stack Developer" delay={0.85} speed={0.02} />
                <br />
                <TypewriterText text="Focused on Elegant Interfaces" delay={1.3} speed={0.02} />
                <br />
                <TypewriterText text="and Solid Backend Architecture" delay={1.95} speed={0.02} />
              </div>
            </div>
          </div>

        </Card>
      </motion.div>
    </section>
  );
}
