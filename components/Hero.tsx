import { Card } from "./ui/card";

import { getImagePath } from "@/lib/getImagePath";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

// Typewriter component for typing effect
const TypewriterText = ({
  text,
  delay = 0,
  className = "",
  speed = 0.05,
}: {
  text: string;
  delay?: number;
  className?: string;
  speed?: number;
}) => {
  // The visible text is a motion value, so typing updates the DOM without re-rendering React.
  const count = useMotionValue(0);
  const shown = useTransform(count, (v) => text.slice(0, Math.round(v)));

  useEffect(() => {
    const controls = animate(count, text.length, {
      delay,
      duration: text.length * speed,
      ease: "linear",
    });
    return () => controls.stop();
  }, [count, text.length, delay, speed]);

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
    <section id="hero" className="">
      <motion.div
        className={
          "flex justify-center items-center"
        }
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
      >
        <Card className="bg-slate-900 border-2 border-cyan-400 rounded-none relative p-8 min-w-96 max-w-2xl hero-card">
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
              <div className="text-yellow-400 text-2xl font-bold mb-2">
                <TypewriterText text="ABHIK RAY" delay={0.75} />
              </div>
              <div className="text-gray-400 text-sm">
                AFFILIATION
              </div>
              <div className="text-cyan-400 text-base mb-4">
                <TypewriterText text="ARCADIS" delay={1.5} />
              </div>
            </div>

            {/* Profile Image */}
            <div className="shrink-0">
              <motion.div
                className="w-24 h-32 border-2 border-cyan-400 overflow-hidden"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                transition={{ 
                  delay: 0.75, 
                  duration: 2,
                  ease: "easeInOut"
                }}
              >
                <img
                  src={getImagePath("/profile.jpg")}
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
                <TypewriterText text="Full Stack Developer" delay={2.8} />
                <br />
                <TypewriterText text="Focused on Elegant Interfaces" delay={3.8} />
                <br />
                <TypewriterText text="and Solid Backend Architecture" delay={4.8} />
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </section>
  );
}
