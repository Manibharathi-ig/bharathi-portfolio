import React, { useRef, useState } from "react";
import {
  BriefcaseBusiness,
  Workflow,
  Rocket,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const benefits: Benefit[] = [
  {
    title: "KPI-Driven Strategy",
    icon: BriefcaseBusiness,
    description:
      "Every architecture decision aligns with your business goals. I translate technical strategies directly into customer conversions, server cost optimization, and speed-to-market.",
  },
  {
    title: "Full-Cycle Execution",
    icon: Workflow,
    description:
      "Taking systems from conceptual whiteboard requirements and normalized database schemas to optimized RESTful endpoints, fluid user interfaces, and secure cloud pipelines.",
  },
  {
    title: "High-Availability Architecture",
    icon: Rocket,
    description:
      "Designing server structures, load-handling routes, and database query layers using Prisma and PostgreSQL to ensure absolute stability under heavy operational loads.",
  },
  {
    title: "Structured Reporting",
    icon: MessagesSquare,
    description:
      "Maintaining transparency through clear sprint updates, milestone tracking, and documentation, ensuring your stakeholders stay aligned throughout the engineering cycle.",
  },
  {
    title: "Performance & Security First",
    icon: ShieldCheck,
    description:
      "Every release is checked against strict performance audits, type safety guidelines (Zod/TypeScript), secure request validation, and clean design systems.",
  },
  {
    title: "Post-Launch Partnership",
    icon: Sparkles,
    description:
      "Supporting products beyond initial deployment with ongoing maintenance, migration updates, security patches, and incremental feature growth to match business scaling.",
  },
];

type BenefitCardProps = {
  benefit: Benefit;
  index: number;
};

function BenefitCard({ benefit, index }: BenefitCardProps) {
  const reduceMotion = useReducedMotion();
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

  const Icon = benefit.icon;

  return (
    <motion.article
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
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>

        <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
          {benefit.title}
        </h3>

        <p className="text-sm leading-relaxed text-zinc-400">
          {benefit.description}
        </p>
      </div>
    </motion.article>
  );
}

export function WhyWorkWithMe() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-work-with-me"
      className="relative w-full overflow-hidden py-24 bg-black"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-cyan-950/20 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Value Proposition
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Engineered for
            <span className="text-gradient-cyan"> Business Outcomes</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-zinc-400">
            Directly aligning technical execution, data architecture, and full lifecycle engineering with your project metrics, performance goals, and stability.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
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
          }}
          transition={{
            delay: 0.15,
            duration: 0.5,
          }}
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {[
            {
              value: "100%",
              label: "Client System Ownership",
            },
            {
              value: "Enterprise",
              label: "Performance Standard",
            },
            {
              value: "AI-Native",
              label: "Operations Flow",
            },
            {
              value: "Zero-Downtime",
              label: "Delivery Guarantee",
            },
          ].map((item) => (
            <div
              key={item.value}
              className="rounded-2xl border border-white/[0.05] bg-white/[0.01] p-6 text-center backdrop-blur-2xl transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.03]"
            >
              <div className="text-2xl font-bold text-gradient-cyan">
                {item.value}
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={benefit.title}
              benefit={benefit}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}