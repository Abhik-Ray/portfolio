import React, { memo, useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

import { Plus } from "lucide-react";
import { getImagePath } from "@/lib/getImagePath";
import { type HTMLMotionProps, motion } from "framer-motion";

// Move static data outside component to prevent re-creation on every render
const skills = [
  {
    name: "TypeScript",
    logo: "/vectors/typescript-logo.svg",
    hint: "Strict types and interfaces, no 'any'. Led a 10,000+ LOC migration from class components to functional TypeScript",
  },
  {
    name: "React",
    logo: "/vectors/react-logo.svg",
    hint: "Redux Toolkit, TanStack Query, Zustand, React Router, Motion and Testing Library. Go-to frontend specialist on my team",
  },
  {
    name: "Next.js",
    logo: "/vectors/next-js-logo.svg",
    hint: "Full-stack SSR PWAs with Prisma and PostgreSQL, including service-worker push notifications",
  },
  {
    name: "React Native",
    logo: "/vectors/react-native-logo.svg",
    hint: "Upgraded React Native across 3 production apps and built cross-platform features for web, mobile and Teams",
  },
  {
    name: "Tailwind CSS",
    logo: "/vectors/tailwind-logo.svg",
    hint: "Responsive, accessible UI with Tailwind and shadcn/ui",
  },
  {
    name: "Vite",
    logo: "/vectors/vite-logo.svg",
    hint: "Led a Webpack/Grunt to Vite migration that cut builds from 1.3 minutes to 5 seconds",
  },
  {
    name: "Redux Toolkit",
    logo: "/vectors/redux-logo.svg",
    hint: "Moved large legacy codebases to Redux Toolkit for predictable state",
  },
  {
    name: "Leaflet & MapLibre",
    logo: "/vectors/leaflet-logo.svg",
    hint: "Rewrote React Leaflet adapters for floor plans and moved a 1M+ user platform from Google Maps to MapLibre + HERE",
  },
  {
    name: "Laravel",
    logo: "/vectors/laravel-logo.svg",
    hint: "Architected a notification microservice with AWS SQS and FCM that replaced OneSignal, saving $100k/year",
  },
  {
    name: "CakePHP",
    logo: "/vectors/cakephp-logo.svg",
    hint: "Logging behaviors, JWT signing and query optimizations in a production MVC backend",
  },
  {
    name: "FastAPI",
    logo: "/vectors/fastapi-logo.svg",
    hint: "Built serverless backend endpoints on DynamoDB and AWS EventBridge",
  },
  {
    name: ".NET",
    logo: "/vectors/dotnet-logo.svg",
    hint: "Worked on a large C# .NET traffic platform with a Canadian team across time zones",
  },
  {
    name: "PostgreSQL",
    logo: "/vectors/postgresql-logo.svg",
    hint: "Relational data modelling and queries through Prisma",
  },
  {
    name: "AWS",
    logo: "/vectors/aws-logo.svg",
    hint: "SQS, EventBridge, DynamoDB and S3, with LocalStack for local development",
  },
  {
    name: "Docker",
    logo: "/vectors/docker-logo.svg",
    hint: "Containerized services and local AWS stacks for consistent development",
  },
  {
    name: "Firebase",
    logo: "/vectors/firebase-logo.svg",
    hint: "Firebase Cloud Messaging for push notifications and Firebase for mobile apps",
  },
  {
    name: "Vitest",
    logo: "/vectors/vitest-logo.svg",
    hint: "Unit testing with Vitest, Jest and React Testing Library, plus AI-assisted test generation",
  },
  {
    name: "GitHub Copilot",
    logo: "/vectors/githubcopilot-logo.svg",
    hint: "Daily Copilot CLI with parallel agents and custom test-generation agents, behind a 4-stage review gate for AI code",
  },
  {
    name: "Prisma",
    logo: "/vectors/prisma-logo.svg",
    hint: "Efficient, reusable queries for APIs and server components",
  },
  {
    name: "Flutter",
    logo: "/vectors/flutter-logo.svg",
    hint: "Built responsive, crisp Android apps",
  },
  {
    name: "Unity",
    logo: "/vectors/unity-logo.svg",
    hint: "Built a variety of games in both 2D and 3D",
  },
  {
    name: "Blender",
    logo: "/vectors/blender-logo.svg",
    hint: "Built scenes and models for a range of projects",
  },
  {
    name: "Illustrator",
    logo: "/vectors/illustrator-logo.svg",
    hint: "Pixel-perfect SVGs for apps and the web",
  },
  {
    name: "Inkscape",
    logo: "/vectors/inkscape-logo.svg",
    hint: "Pixel-perfect SVGs for apps and the web",
  },
] as const;

const SkillItem = memo(({ skill, ...props }: { skill: (typeof skills)[number] } & HTMLMotionProps<"li">) => (
  // props/ref come from TooltipTrigger asChild
  <motion.li
    {...props}
    tabIndex={0}
    className="aspect-square w-full border border-foreground flex flex-col items-center justify-center p-3 md:p-4 gap-2 md:gap-3 relative overflow-hidden modal-cut bg-black"
    initial="initial"
    whileHover="hover"
    style={{ willChange: "transform" }}
  >
    {/* Fill animation overlay */}
    <motion.div
      className="absolute inset-0 bg-[oklch(0.9_0.15_203/0.2)] origin-left"
      variants={{
        initial: { scaleX: 0 },
        hover: { scaleX: 1 },
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    />

    {/* Plus icons */}
    <Plus className="absolute top-1 left-1 md:top-2 md:left-2 w-3 h-3 md:w-4 md:h-4 z-10" />
    <Plus className="absolute top-1 right-1 md:top-2 md:right-2 w-3 h-3 md:w-4 md:h-4 z-10" />
    <Plus className="absolute bottom-1 left-1 md:bottom-2 md:left-2 w-3 h-3 md:w-4 md:h-4 z-10" />

    <div
      className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center z-10"
      style={{
        backgroundColor: "var(--foreground)",
        WebkitMaskImage: `url(${getImagePath(skill.logo)})`,
        maskImage: `url(${getImagePath(skill.logo)})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
    <span className="text-center text-xs md:text-sm z-10">{skill.name}</span>
  </motion.li>
));

SkillItem.displayName = "SkillItem";

// Radix tooltips open on hover/focus only, so touch users never saw the hints.
// A tap now opens it; tapping anywhere else closes it.
function SkillWithHint({ skill }: { skill: (typeof skills)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <Tooltip open={open} onOpenChange={setOpen} delayDuration={500}>
      <TooltipTrigger
        asChild
        onClick={(e) => {
          e.preventDefault(); // stops Radix closing it again on click
          setOpen(true);
        }}
      >
        <SkillItem skill={skill} />
      </TooltipTrigger>
      {/* collisionPadding + max width keep long hints wrapped inside the screen on phones */}
      <TooltipContent collisionPadding={16} className="text-sm max-w-[min(20rem,calc(100vw-2rem))] whitespace-normal text-balance">
        {skill.hint}
      </TooltipContent>
    </Tooltip>
  );
}

const Skills: React.FC = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <header className="mb-10">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-thin">Skills</h2>
        </header>
        {/* Skills component */}
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-8 lg:gap-20">
          {skills.map((skill) => (
            <SkillWithHint key={skill.name} skill={skill} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
