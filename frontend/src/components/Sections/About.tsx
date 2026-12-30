import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../UI/SectionHeading";
import { Code2, BrainCircuit, ShieldCheck, Cpu } from "lucide-react";


interface HighlightItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const highlights: HighlightItem[] = [
  {
    icon: <Code2 className="w-6 h-6 text-cyan-400" />,
    title: "Web Applications",
    desc: "Building modern web applications and responsive interfaces using React, Next.js, TypeScript and modern frontend technologies.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-blue-400" />,
    title: "Backend Systems",
    desc: "Designing APIs, databases, authentication and business logic to support reliable full-stack applications.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    title: "Business Platforms",
    desc: "Building dashboards, admin systems, workflows and digital tools tailored to real business operations.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-indigo-400" />,
    title: "AI-Powered Features",
    desc: "Integrating AI capabilities into software where they can improve workflows, automation and user experiences.",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden z-10 bg-black">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-cyan-950/20 rounded-full blur-[130px] pointer-events-none -z-0" />

      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="From Business Problems to Software"
          subtitle="Combining systems engineering with intelligent applications to build software that drives company performance."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-16">
          
          {/* Left Side: Pitch/Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 text-zinc-400 text-base md:text-lg leading-relaxed text-left"
          >
            <p>
  I build software around{" "}
  <strong className="text-white font-semibold">
    real business needs
  </strong>
  — from customer-facing web applications and internal platforms to
  backend systems and AI-powered integrations. My focus goes beyond
  writing code; I work to understand the problem, design the right
  solution, and turn business requirements into reliable software.
</p>

<p>
  I work across the{" "}
  <strong className="text-white font-semibold">
    full stack
  </strong>
  , connecting frontend experiences with APIs, databases,
  authentication, and deployment. The goal is simple: build software
  that is maintainable, dependable, and useful in the real world.
</p>

<p>
  I’m also exploring how{" "}
  <strong className="text-cyan-400 font-semibold">
    AI can make software more useful
  </strong>
  {" "}— from intelligent workflows and automation to practical AI
  integrations. I’m continuously expanding this area as I build,
  experiment, and learn new technologies.
</p>
          </motion.div>

          {/* Right Side: Interactive Highlights Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {highlights.map((item, index) => (
              <AboutCard key={index} item={item} index={index} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

interface AboutCardProps {
  item: HighlightItem;
  index: number;
}

const AboutCard: React.FC<AboutCardProps> = ({ item, index }) => {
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
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 15,
        delay: index * 0.1,
      }}
      whileHover={{ y: -4 }}
      className="spotlight-card spotlight-border p-8 rounded-2xl glass-card transition-all duration-300 flex flex-col items-start text-left h-full"
    >
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6">
          {item.icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-400">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
};
