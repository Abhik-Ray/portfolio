import { lazy, memo, Suspense, useRef } from "react";

import ConsentBanner from "@/components/ConsentBanner";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GridBG from "@/components/GridBG";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getImagePath } from "@/lib/getImagePath";

// Memoize sections to prevent unnecessary re-renders
const MemoizedExperience = memo(Experience);
const MemoizedSkills = memo(Skills);
// Below the fold: split into their own files so the first screen loads without
// the carousel library and the gallery code.
const Projects = lazy(() => import("@/components/Projects"));
const Art = lazy(() => import("@/components/Art"));

export default function Home() {
  const contactRef = useRef<HTMLDivElement>(null);

  return (
    <TooltipProvider>
      {/* overflow-x-clip: slide-in animations start offset sideways and would otherwise widen the page on phones */}
      <main className="relative overflow-x-clip">
        {/* pointer-events-none: this fixed layer sits above unpositioned content and would steal hovers/clicks */}
        <div className="fixed inset-0 w-screen h-screen pointer-events-none">
          <GridBG contactRef={contactRef}/>
        </div>
        <div className="relative z-10 h-screen flex items-center justify-center px-6 sm:px-12">
          <Hero />
        </div>
        <MemoizedExperience />
        <MemoizedSkills />
        {/* min-h placeholder keeps Contact from jumping up while these load */}
        <Suspense fallback={<div className="min-h-screen" />}>
          <Projects />
          <Art />
        </Suspense>
        <Contact ref={contactRef} />
      </main>
      <Footer />
      <ConsentBanner />

      {/* Always-visible resume tab on the right edge */}
      <a
        href={getImagePath("/Abhik-Ray-Resume-FullStack-AI.pdf")}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed right-0 top-1/2 z-50 -translate-y-1/2 overflow-hidden border-2 border-r-0 border-primary bg-black px-2 py-4 font-bold tracking-widest text-primary"
      >
        <span className="absolute inset-0 bg-primary translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
        {/* vertical-rl + rotate reads bottom-to-top, like a tab on a folder */}
        <span className="relative z-10 block rotate-180 [writing-mode:vertical-rl] group-hover:text-black transition-colors duration-300">
          [RESUME]
        </span>
      </a>
    </TooltipProvider>
  );
}
