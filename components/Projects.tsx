import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import React, { useMemo } from "react";

import Autoplay from "embla-carousel-autoplay";
import { CalendarClock, Construction, FileUser, LampDesk, ParkingMeter, Siren, Soup, Truck } from "lucide-react";
import { Badge } from "./ui/badge";
import { getImagePath } from "@/lib/getImagePath";
import { motion } from "framer-motion";

// Move static data outside component to prevent re-creation on every render
const projects = [
  {
    title: "PA Alert Now",
    kind: "ARCADIS",
    text: "A statewide emergency and road-closure platform for Pennsylvania. Co-led a 4-person frontend team over a year of 3-month release cycles across 9–10 internal modules and a 3-module public portal, owning feature planning, tech debt and architecture. Built Google Maps shape management, IPAWS alert testing, Vitest unit tests, Snyk scanning and reCAPTCHA v3, and mentored interns.",
    tech: ["React", "TypeScript", "Google Maps", "Vitest", "Snyk", "reCAPTCHA v3"],
    icon: Construction,
  },
  {
    title: "HotSpot Digital Solutions",
    kind: "ARCADIS",
    text: "Digital permits, real-time parking availability and DMV-integrated citations. Architected and led a standalone notification microservice to replace OneSignal, saving $100,000/year in licensing. Upgraded React Native across 3 production apps and added CakePHP logging behaviors, JWT signing and query optimizations for a more reliable backend.",
    tech: ["Laravel", "AWS SQS", "Firebase Cloud Messaging", "Docker", "LocalStack", "React Native", "CakePHP"],
    icon: ParkingMeter,
  },
  {
    title: "Nspace",
    kind: "ARCADIS",
    text: "Workspace management for hybrid offices on web, mobile and Microsoft Teams: desk and room booking on interactive floor plans, visitor management and QR check-in. Led the Webpack/Grunt to Vite migration (builds from 1.3 minutes to 5 seconds), refactored 100+ files (10,000+ LOC) to functional TypeScript with Redux Toolkit, rewrote React Leaflet adapters, built Outlook calendar sync, and moved translations to S3 so analysts can edit them without a Jira ticket.",
    tech: ["TypeScript", "React", "React Native", "Redux Toolkit", "Vite", "Leaflet", "i18next", "AWS S3", "Microsoft SSO"],
    icon: LampDesk,
  },
  {
    title: "TravelIQ",
    kind: "ARCADIS",
    text: "A 511 traffic and emergency platform serving 1M+ commuters and commercial drivers across North America, built with a Canadian team across time zones. Migrated mapping from the Google Maps API to open-source MapLibre with HERE routing, geocoding and highway shields, cutting third-party mapping costs by an estimated 60%+.",
    tech: ["C# .NET", "JavaScript", "MapLibre", "HERE APIs"],
    icon: Truck,
  },
  {
    title: "Compliance Scheduling PWA",
    kind: "ARCADIS",
    text: "A serverless app for planning compliance schedules. Led the frontend architecture and contributed to the backend. Renders complex recurring and long-running schedules on the fly instead of storing every event instance.",
    tech: ["React", "TypeScript", "TanStack Query", "FullCalendar", "shadcn/ui", "FastAPI", "DynamoDB", "AWS EventBridge", "Microsoft Entra SSO"],
    icon: CalendarClock,
  },
  {
    title: "AI Resume Builder",
    kind: "PERSONAL",
    links: [{ label: "LIVE", href: "https://abhik-ray.github.io/resume-builder/" }, { label: "CODE", href: "https://github.com/Abhik-Ray/resume-builder" }],
    text: "A personal project, deployed: an AI-powered resume builder that drafts and tailors resume content with Google's GenAI SDK and renders a print-ready PDF in the browser.",
    tech: ["React", "TypeScript", "Google GenAI SDK", "@react-pdf/renderer"],
    icon: FileUser,
  },
  {
    title: "Event Management App",
    kind: "ARCADIS",
    text: "A full-stack PWA for organizers to track live event attendance, with service-worker SOS notifications so attendees can raise an alert in an emergency.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "SSR", "Service Workers"],
    icon: Siren,
  },
  {
    title: "LunchApp",
    kind: "ARCADIS",
    text: "A full-stack PWA that forecasts daily employee meal demand to cut office food waste, and manages time slots for space planning.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "SSR", "PWA"],
    icon: Soup,
  },
  {
    title: "React Dead Simple Stopwatch Hook",
    kind: "PERSONAL",
    links: [{ label: "NPM", href: "https://www.npmjs.com/package/react-dead-simple-stopwatch-hook" }, { label: "CODE", href: "https://github.com/Abhik-Ray/react-dead-simple-stopwatch-hook" }],
    text: "A simple and reusable React hook for creating a stopwatch, published on npm.",
    tech: ["TypeScript", "React", "NPM"],
    images: ["/projects/NPM1.webp"],
    aspect: "1000/640",
  },
  {
    title: "Skin Cancer Detection using CNN",
    kind: "PERSONAL",
    links: [{ label: "CODE", href: "https://github.com/Abhik-Ray/CNN-skin-cancer-lesion-detection" }],
    text: "A CNN-based system to classify skin lesion images, with a simple web interface for uploading images and viewing results.",
    tech: ["Python", "TensorFlow", "Django", "HTML", "CSS"],
    images: ["/projects/CNN1.webp", "/projects/CNN2.webp", "/projects/CNN3.webp"],
    aspect: "960/546",
  },
  {
    title: "My Movie List",
    kind: "PERSONAL",
    links: [{ label: "CODE", href: "https://github.com/Abhik-Ray/My-Movie-List" }],
    text: "A cross-platform mobile app built with Flutter, with a clean, responsive UI.",
    tech: ["Dart", "Flutter", "Firebase"],
    images: [
      "/projects/MML1.webp",
      "/projects/MML2.webp",
      "/projects/MML3.webp",
      "/projects/MML4.webp",
    ],
    aspect: "270/540",
  },
];

const Projects: React.FC = () => {
  // Memoize autoplay plugin once
  const autoplayPlugin = useMemo(
    () =>
      Autoplay({
        delay: 3000,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
      }),
    [],
  );

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <header className="mb-10">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-thin">
            Projects
          </h2>
        </header>
      </div>
      {projects.map((project, index) => {
        const isEven = index % 2 === 0;
        const Icon = project.icon;
        return (
          <div
            key={index}
            className="group/project max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-10 mb-6 md:py-16 md:mb-16 last:mb-0"
          >
            <div
              className={`w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${!isEven ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Image Section */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
                className={`${!isEven ? "lg:order-2" : ""}`}
                style={{ willChange: "opacity, transform" }}
              >
                {project.images && project.aspect && (
                  <Carousel
                    className={project.images.length > 1 ? "w-full px-12 sm:px-16" : "w-full"}
                    opts={{ loop: true }}
                    plugins={[autoplayPlugin]}
                    style={
                      project.aspect === "270/540"
                        ? { maxWidth: "calc(270px + 8rem)", margin: "0 auto" }
                        : {}
                    }
                  >
                    {/* Terminal-style window frame so bright screenshots sit inside the dark theme */}
                    <div className="border-2 border-foreground bg-black">
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-between gap-3 border-b-2 border-foreground px-3 py-1 text-xs tracking-wider text-foreground"
                      >
                        <span className="truncate">
                          {">"} {project.title.toUpperCase().replace(/\s+/g, "_")}
                        </span>
                        <span className="flex shrink-0 gap-1.5">
                          <span className="size-2 border border-foreground" />
                          <span className="size-2 border border-foreground" />
                          <span className="size-2 bg-foreground" />
                        </span>
                      </div>
                      <CarouselContent>
                        {project.images.map((img, imgIndex) => (
                          <CarouselItem key={imgIndex}>
                            <div
                              className="relative mx-auto w-full"
                              style={{ aspectRatio: `${project.aspect}` }}
                            >
                              <img
                                src={getImagePath(img)}
                                alt={`${project.title} - ${imgIndex + 1}`}
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 w-full h-full object-contain brightness-85 saturate-75 transition duration-300 group-hover/project:brightness-100 group-hover/project:saturate-100"
                                sizes="(max-width: 768px) 100vw, 960px"
                              />
                              {/* CRT scanlines over the screenshot; fade out while the cursor is anywhere on this project */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.18)_0_1px,transparent_1px_3px)] transition-opacity duration-300 group-hover/project:opacity-0"
                              />
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </div>
                    {project.images.length > 1 && (
                      <>
                        <CarouselPrevious className="left-0 -translate-y-1/2 size-10 sm:size-12" />
                        <CarouselNext className="right-0 -translate-y-1/2 size-10 sm:size-12" />
                      </>
                    )}
                  </Carousel>
                )}
                {Icon && (
                  // absoluteStrokeWidth keeps a 1px line at any size, matching the thin terminal look
                  <Icon
                    className="mx-auto"
                    style={{ stroke: "var(--foreground)", fill: "black", width: "min(18rem, 70vw)", height: "min(18rem, 70vw)" }}
                    strokeWidth={1}
                    absoluteStrokeWidth
                  />
                )}
              </motion.div>

              {/* Text Section */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`space-y-6 ${!isEven ? "lg:order-1" : ""}`}
              >
                {/* Client work vs personal projects */}
                <p className="font-mono text-xs tracking-widest text-yellow-400">
                  [{project.kind}]
                </p>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold ">
                  {project.title}
                </h3>
                <p className="text-lg md:text-xl leading-relaxed">
                  {project.text}
                </p>
                <p className="text-xl">
                {project.tech.map(tech => <Badge key={tech} variant={"default"} className="mx-2 rounded-none">{tech}</Badge>)}
                </p>
                {project.links && (
                  <div className="flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title}: ${link.label.toLowerCase()} (opens in a new tab)`}
                        className="group relative overflow-hidden border-2 border-primary px-4 py-1.5 font-mono text-sm font-bold text-primary"
                      >
                        <span className="absolute inset-0 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                        <span className="relative z-10 group-hover:text-black transition-colors duration-300">[{link.label}]</span>
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default Projects;