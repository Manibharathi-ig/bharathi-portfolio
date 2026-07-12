import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "../UI/SectionHeading";
import {
  Layout,
  Database,
  Cloud,
  MonitorSmartphone,
  Bot,
  Lightbulb,
} from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Architecture",
    icon: <MonitorSmartphone className="w-5 h-5 text-cyan-400" />,
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "State Management",
      "Responsive Layouts",
    ],
  },
  {
    title: "Systems & API Engineering",
    icon: <Database className="w-5 h-5 text-blue-400" />,
    skills: [
      "Node.js (Express)",
      "PostgreSQL",
      "RESTful APIs",
      "Prisma ORM",
      "Database Normalization",
      "Query Optimization",
      "Request Validation (Zod)",
    ],
  },
  {
    title: "Enterprise Platforms & CMS",
    icon: <Layout className="w-5 h-5 text-pink-400" />,
    skills: [
      "WordPress Core",
      "WooCommerce Architecture",
      "Odoo ERP Integration",
      "OpenCart Solutions",
      "Theme & Plugin Customization",
      "Payment Gateway Setup",
    ],
  },
  {
    title: "Infrastructure & Systems Operations",
    icon: <Cloud className="w-5 h-5 text-purple-400" />,
    skills: [
      "Cloud Virtual Servers",
      "SSH & Linux Basics",
      "Domain Migrations",
      "DNS Routing & Records",
      "SSL Configurations",
      "E-mail Infrastructure Setup",
    ],
  },
  {
    title: "AI & Modern Development",
    icon: <Bot className="w-5 h-5 text-emerald-400" />,
    skills: [
      "Python Programming",
      "AI API Integration",
      "Prompt Engineering",
      "AI Assisted Development",
      "Automated Workflows",
      
    ],
  },
  {
    title: "Operational Execution",
    icon: <Lightbulb className="w-5 h-5 text-amber-400" />,
    skills: [
      "System Architecting",
      "Requirements Deciphering",
      "Rapid Feature Prototyping",
      "Root-Cause Diagnosis",
      "Direct Stakeholder Alignment",
    ],
  },
];

export const Skills: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-24 relative overflow-hidden z-10 bg-black">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Technical Arsenal"
          subtitle="Enterprise technologies, system engineering capabilities, and strategic platforms built from production delivery."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} reduceMotion={!!reduceMotion} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillCardProps {
  category: SkillCategory;
  index: number;
  reduceMotion: boolean;
}

const SkillCard: React.FC<SkillCardProps> = ({ category, index, reduceMotion }) => {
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
              y: 25,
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
        delay: index * 0.08,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -5,
            }
      }
      className="spotlight-card spotlight-border p-8 rounded-2xl glass-card transition-all duration-300 flex flex-col items-start text-left h-full"
    >
      <div className="relative z-10 w-full">
        {/* Card Title Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
            {category.icon}
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            {category.title}
          </h3>
        </div>

        {/* Skill Capsule List */}
        <div className="flex flex-wrap gap-2 w-full">
          {category.skills.map((skill, sIndex) => (
            <motion.span
              key={sIndex}
              whileHover={reduceMotion ? undefined : { scale: 1.03, y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-white/[0.01] border border-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.03] hover:border-white/[0.12] transition-colors duration-300 cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
