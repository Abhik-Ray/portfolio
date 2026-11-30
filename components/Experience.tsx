import React, { memo } from "react";

import { motion } from "framer-motion";

// Move animation variants outside component to prevent re-creation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      type: "spring" as const,
      stiffness: 100,
      damping: 15
    }
  }
};

// Static experience data
const experiences = [
  {
    id: 'arcadis',
    company: 'Arcadis',
    period: 'Oct 2021 - Present',
    // Newest first: reads as a promotion ladder
    roles: [
      { title: 'Software Developer II', period: 'Dec 2024 - Present' },
      { title: 'Software Developer', period: 'Jul 2022 - Dec 2024' },
      { title: 'Software Development Intern', period: 'Oct 2021 - Jul 2022' },
    ],
    highlights: [
      'Co-led a 4-person frontend team on a statewide emergency platform, owning feature planning, tech debt and architecture, and mentored interns.',
      'Architected a notification microservice that replaced OneSignal, saving $100,000/year in licensing.',
      'Migrated bundling from Webpack to Vite, cutting builds from 1.3 minutes to 5 seconds, and added pre-commit hooks, linting and CI automation.',
      'Refactored 100+ files (10,000+ LOC) to functional TypeScript with Redux Toolkit.',
      'Moved a 511 traffic platform serving 1M+ commuters from Google Maps to MapLibre, cutting mapping costs by an estimated 60%+.',
      'Implemented auth flows (JWT access + refresh), role-based access and scalable data strategies.',
      'Improved Lighthouse performance to 90+ via code-splitting, memoization, caching and lazy loading.',
    ]
  },
  {
    id: 'highradius',
    company: 'HighRadius',
    period: 'Jan 2021 - Mar 2021',
    roles: [{ title: 'Machine Learning & React Intern', period: 'Jan 2021 - Mar 2021' }],
    highlights: [
      'Built a machine learning model to predict business outcomes, from data preprocessing through training and evaluation.',
      "Surfaced the model's predictions in a React web interface for visualization and interaction.",
    ]
  }
] as const;

const ExperienceItem = memo(({ experience }: { experience: typeof experiences[number] }) => (
  <motion.li className="relative md:pl-12" variants={itemVariants}>
    <div 
      role="article" 
      className="p-6 border border-foreground bg-black relative overflow-hidden modal-cut"
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-foreground" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-foreground" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-foreground" />

      <div className="flex flex-col justify-end md:flex-row md:items-start md:justify-between gap-4 relative z-10">
        <div>
          <h3 className="text-5xl font-semibold text-yellow-400">
            {experience.company}
          </h3>
          {experience.roles.length === 1 ? (
            <p className="text-sm italic text-yellow-400">
              {experience.roles[0].title} • {experience.period}
            </p>
          ) : (
            // Promotion timeline: newest role on top, highlighted
            <ol className="mt-3 border-l-2 border-yellow-400/40 pl-4 space-y-1">
              {experience.roles.map((role, i) => (
                <li key={role.title} className={`relative text-sm italic ${i === 0 ? "text-yellow-400" : "text-yellow-400/60"}`}>
                  <span aria-hidden="true" className={`absolute -left-[1.4rem] top-1.5 size-2.5 border-2 border-yellow-400 ${i === 0 ? "bg-yellow-400" : "bg-black"}`} />
                  {role.title} • {role.period}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <ul className="mt-4 space-y-2 text-sm list-disc list-inside relative z-10 text-foreground">
        {experience.highlights.map((highlight, idx) => (
          <li key={idx}>{highlight}</li>
        ))}
      </ul>
    </div>
  </motion.li>
));

ExperienceItem.displayName = 'ExperienceItem';

const Experience: React.FC = () => {
  return (
    <section
      aria-label="Experience"
      className="relative py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <header className="mb-10">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-thin">
            Experience
          </h2>
        </header>

        <motion.ul 
          className="space-y-24 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Animated vertical timeline line */}
          <motion.div 
            className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-0.5 bg-foreground/50"
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          {/* Animated raindrop traveling down the timeline.
              The full-height track is moved with transform (GPU only) instead
              of animating `top`, which re-ran page layout every frame. The
              clip stops the moved track from adding extra scroll height. */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] md:left-1/2 top-0 w-0.5 pointer-events-none overflow-hidden"
            style={{ bottom: "-6rem" }}
          >
            <motion.div
              className="absolute inset-x-0 top-0"
              style={{ height: "calc(100% - 6rem)", willChange: "transform, opacity" }}
              initial={{ y: "0%", opacity: 0 }}
              // whileInView (not animate) so the loop stops while off screen
              whileInView={{
                y: ["0%", "100%"],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 2.5,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              <div className="w-full h-24 bg-linear-to-b from-transparent via-foreground to-transparent" />
            </motion.div>
          </div>

          {experiences.map((experience) => (
            <ExperienceItem key={experience.id} experience={experience} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Experience;
