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
    title: "Client Platforms",
    desc: "Building highly interactive web applications using React, Vite, and TypeScript engineered for optimal speed.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-blue-400" />,
    title: "Robust Backends",
    desc: "Designing secure RESTful APIs and database relations with Node.js, Express, PostgreSQL, and Prisma.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    title: "Enterprise Deployments",
    desc: "Handling end-to-end setups including cloud hosting, secure SSL configurations, DNS, and server migration.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-indigo-400" />,
    title: "AI Integration",
    desc: "Connecting systems with large language models and smart data pipelines to automate operations.",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden z-10 bg-black">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-cyan-950/20 rounded-full blur-[130px] pointer-events-none -z-0" />

      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Engineering Business Value"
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
              I am a software engineer dedicated to building{" "}
              <strong className="text-white font-semibold">
                complete digital assets and scalable systems
              </strong>
              . My focus is not just writing lines of code, but understanding your business goals and translating them into robust, high-performance web products.
            </p>
            <p>
              From database architecture and api gateways to frontend user interfaces, I manage the{" "}
              <strong className="text-white font-semibold">
                entire software lifecycle
              </strong>
              . I ensure applications are built for high availability, security, and performance using modern cloud servers.
            </p>
            <p>
              As software evolves, I actively design solutions that integrate{" "}
              <strong className="text-cyan-400 font-semibold">
                automation and machine learning
              </strong>
              . I build smarter tools by connecting web ecosystems with data pipelines and modern APIs, ensuring your product remains competitive and efficient.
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
