import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionHeading } from "../UI/SectionHeading";
import {  Github, Globe, ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  metrics: string[];
  icon: React.ReactNode;
  color: string;
  primaryAction: {
    label: string;
    path: string;
    isExternal: boolean;
  };
  github?: string;
}

const projects: Project[] = [
  // {
  //   title: "Restaurant Ordering Platform",
  //   category: "Flagship SaaS Application",
  //   description:
  //     "A Flutter-based restaurant ordering platform currently in development, designed to simplify restaurant operations through digital ordering, menu management, order tracking and an intuitive administrative dashboard. The platform is being built with a scalable architecture to support future business growth.",
  //   tech: ["Flutter", "Dart", "Express.js", "PostgreSQL", "Prisma"],
  //   metrics: ["0% Aggregator Fees", "Live status", "Flutter App"],
  //   icon: <Code2 className="w-5 h-5 text-cyan-400" />,
  //   color: "from-cyan-500/10 to-transparent",
  //   primaryAction: {
  //     label: "In Development",
  //     path: "#",
  //     isExternal: false,
  //   },
  //   github: "https://github.com/Manibharathi-ig",
  // },
  {
    title: "Professional Portfolio",
    category: "Personal Brand",
    description:
      "A developer platform integrating secure admin login workflows, client contact form parsing, and database schemas with a clean telemetry dashboard for tracking enquirer communications.",
    tech: ["React", "Express.js", "PostgreSQL", "Prisma ORM", "Framer Motion", "Tailwind CSS"],
    metrics: ["Secure Admin Login", "Prisma Schemas", "Enquiry Dashboard"],
    icon: <Globe className="w-5 h-5 text-blue-400" />,
    color: "from-blue-500/10 to-transparent",
    primaryAction: {
      label: "View site",
      path: "https://bharathi-portfolio-two.vercel.app/",
      isExternal: true,
    },
    github: "https://github.com/Manibharathi-ig/bharathi-portfolio",
  },
  {
    title: "Scuplt Academy",
    category: "Freelance client project",
    description:
      "Designed and developed a modern service-based website for Sculpt Academy, focusing on responsive user experience, performance optimization, content management, hosting configuration, DNS management and production deployment to establish a strong online presence.",
    tech: ["WordPress Core", "Elementor", "HTML", "CSS", "JavaScript"],
    metrics: ["Responsive design", "Optimized Page Speed", "Production Ready"],
    icon: <Globe className="w-5 h-5 text-pink-400" />,
    color: "from-pink-500/10 to-transparent",
    primaryAction: {
      label: "View Site",
      path: "https://www.sculptacademy.in/",
      isExternal: true,
    },
  },
  {
    title: "Scuplt Academy",
    category: "Freelance client project",
    description:
      "Designed and developed a modern service-based website for Sculpt Academy, focusing on responsive user experience, performance optimization, content management, hosting configuration, DNS management and production deployment to establish a strong online presence.",
    tech: ["WordPress Core", "Elementor", "HTML", "CSS", "JavaScript"],
    metrics: ["Responsive design", "Optimized Page Speed", "Production Ready"],
    icon: <Globe className="w-5 h-5 text-pink-400" />,
    color: "from-pink-500/10 to-transparent",
    primaryAction: {
      label: "View Site",
      path: "https://www.sculptacademy.in/",
      isExternal: true,
    },
  },
  // {
  //   title: "AI Requirement Spec Analyzer",
  //   category: "AI SaaS (In Development)",
  //   description:
  //     "An automated intelligence application that parses unstructured business requirements to build technical blueprints, relational schemas, and sprint backlogs using RAG pipelines.",
  //   tech: ["React (Next.js)", "Python Core", "LLM APIs", "Vector Database", "Tailwind CSS"],
  //   metrics: ["AI Architecture Engine", "RAG Prompt Pipelines", "Auto DB Schemas"],
  //   icon: <Bot className="w-5 h-5 text-emerald-400" />,
  //   color: "from-emerald-500/10 to-transparent",
  //   primaryAction: {
  //     label: "In Development",
  //     path: "#",
  //     isExternal: false,
  //   },
  // },
];

export const Projects: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-black z-0">
      {/* Background glow overlay */}
      <div className="absolute bottom-0 right-0 w-[550px] h-[550px] bg-blue-950/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Featured Case Studies"
          subtitle="Showcasing production applications, client platforms, and high-value software systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} reduceMotion={!!reduceMotion} />
          ))}
        </div>

        {/* Additional Professional Experience Text block */}
        {/* <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 glass-card rounded-2xl p-8 text-left max-w-5xl mx-auto border border-white/[0.05]"
        >
          <h3 className="text-xl font-bold text-white mb-4 tracking-tight flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Additional Engineering Deliverables
          </h3>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            Successfully delivered and maintained{" "}
            <span className="text-white font-semibold">6+ custom websites</span> across{" "}
            <strong className="text-zinc-200">WooCommerce</strong>,{" "}
            <strong className="text-zinc-200">OpenCart</strong>, and{" "}
            <strong className="text-zinc-200">Odoo</strong> platforms. I coordinate directly with stakeholders to design responsive user layouts, optimize database structures, handle hosting migrations, manage domains, and configure emails using Hostinger, MilesWeb, and GoDaddy.
          </p>
        </motion.div> */}
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  reduceMotion: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, reduceMotion }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const spotlightStyle = {
    "--mouse-x": `${mousePosition.x}px`,
    "--mouse-y": `${mousePosition.y}px`,
  } as React.CSSProperties;

  const isButtonDisabled = project.primaryAction.path === "#";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={spotlightStyle}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 30,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 15,
        delay: index * 0.1,
      }}
      className="spotlight-card spotlight-border rounded-3xl glass-card transition-all duration-300 flex flex-col h-full group"
    >
      <div className="relative z-10 p-8 flex flex-col flex-grow text-left">
        {/* Card Header Info */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            {project.category}
          </span>
          <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-zinc-300 group-hover:scale-110 group-hover:text-cyan-400 transition-all duration-300">
            {project.icon}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>

        {/* Strategic Metrics Badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.metrics.map((metric, mIndex) => (
            <span
              key={mIndex}
              className="px-2.5 py-1 text-xs font-semibold rounded bg-cyan-500/[0.04] border border-cyan-500/10 text-cyan-400 tracking-wide"
            >
              {metric}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {project.tech.map((tech, tIndex) => (
            <span
              key={tIndex}
              className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 bg-white/[0.02] border border-white/[0.05] px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions Row */}
        <div className="flex items-center gap-4 pt-4 border-t border-white/[0.06] mt-auto">
          {project.primaryAction.isExternal ? (
            <a
              href={project.primaryAction.path}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-cyan-400 hover:text-black transition-colors duration-300"
            >
              {project.primaryAction.label} <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <Link
              to={project.primaryAction.path}
              onClick={(e) => isButtonDisabled && e.preventDefault()}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                isButtonDisabled
                  ? "bg-white/[0.02] border border-white/[0.06] text-zinc-500 cursor-not-allowed"
                  : "bg-white text-black hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
              }`}
            >
              {project.primaryAction.label}
            </Link>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 rounded-xl border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.05] hover:border-white/[0.12] transition-colors text-white"
              aria-label="View Source Code"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
