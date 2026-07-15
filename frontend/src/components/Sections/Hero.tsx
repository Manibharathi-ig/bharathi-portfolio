import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import HeroBackground from "../Background/herobackground";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Laptop,
  Database,
  Cloud,
  LayoutDashboard,
  Cpu,
  Smartphone,
  CheckCircle,
} from "lucide-react";

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse positioning for spotlight effects
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Motion values for 3D parallax tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // Spring configurations for smooth movement
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const springX = useSpring(rotateX, springConfig);
  const springY = useSpring(rotateY, springConfig);

  // Translate mouse coordinate relative to container into rotation values
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !cardRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();

    // Spotlight position
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });

    // 3D Parallax Tilt for the ecosystem visual
    const cardRect = cardRef.current.getBoundingClientRect();
    const centerX = cardRect.left + cardRect.width / 2;
    const centerY = cardRect.top + cardRect.height / 2;

    const mouseXFromCenter = e.clientX - centerX;
    const mouseYFromCenter = e.clientY - centerY;

    // Constrain to maximum 12 degrees tilt
    const rX = -(mouseYFromCenter / (cardRect.height / 2)) * 12;
    const rY = (mouseXFromCenter / (cardRect.width / 2)) * 12;

    rotateX.set(rX);
    rotateY.set(rY);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // Magnetic Button Effect state and spring
  const magBtnX = useMotionValue(0);
  const magBtnY = useMotionValue(0);
  const magBtnSpringX = useSpring(magBtnX, springConfig);
  const magBtnSpringY = useSpring(magBtnY, springConfig);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    // Attract the button towards the cursor by a max offset of 15px
    magBtnX.set(x * 0.35);
    magBtnY.set(y * 0.35);
  };

  const handleMagneticLeave = () => {
    magBtnX.set(0);
    magBtnY.set(0);
  };

  // CSS variables object for inline mouse coordinates
  const spotlightStyle = {
    "--mouse-x": `${mousePosition.x}px`,
    "--mouse-y": `${mousePosition.y}px`,
  } as React.CSSProperties;

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={spotlightStyle}
      className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 pb-16 overflow-hidden bg-black bg-grid-pattern bg-aurora z-10 spotlight-card"
    >
      <HeroBackground />
      {/* Background radial gradient layers */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/[0.04] rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Branding & Core Message */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-md mb-8"
            >
             <span className="hidden lg:flex h-2 w-2 relative">
                
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-zinc-300 uppercase text-center max-w-full">
                Available for Software Development Projects
              </span>
            </motion.div>

            {/* Main Value Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6"
            >
              Building Software That <br />
              <span className="text-gradient-cyan font-extrabold">
                Solves Business Problems.
              </span>
            </motion.h1>

            {/* Business-oriented Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed font-normal"
            >
              I am a{" "}
              <span className="text-white font-medium"> Freelance Software Engineer</span>{" "}
              focused on building scalable web applications, business platforms
              and modern full-stack solutions. I transform business requirements
              into reliable software through clean architecture, thoughtful
              design and practical AI integrations.
            </motion.p>

            {/* Action Triggers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              {/* Primary Call to Action with Magnetic effect */}
              <motion.a
                style={{ x: magBtnSpringX, y: magBtnSpringY }}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                href="#projects"
                className="group relative flex items-center justify-center gap-2.5 px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] w-full sm:w-auto active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                  View Case Studies{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>

              {/* Secondary CTA */}
              <a
                href="#contact"
                className="px-8 py-4 rounded-full border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/[0.15] font-medium text-white transition-all duration-300 text-center w-full sm:w-auto backdrop-blur-md active:scale-95"
              >
                Initiate Project
              </a>

              {/* Social Channels / Quick actions */}
              <div className="flex items-center justify-center gap-3.5 ml-0 sm:ml-4 mt-4 sm:mt-0 w-full sm:w-auto">
                <a
                  href="https://github.com/Manibharathi-ig"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/[0.2] transition-colors backdrop-blur-md"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mani-bharathi2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/[0.2] transition-colors backdrop-blur-md"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="/ManiBharathi_CV.pdf"
                  download
                  className="p-3.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/[0.2] transition-colors backdrop-blur-md"
                  aria-label="Download Curriculum Vitae"
                >
                  <Download className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-12 flex flex-wrap gap-x-6 gap-y-3 items-center border-t border-white/[0.06] pt-6 text-zinc-500 text-xs tracking-wider uppercase font-semibold"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Production-Ready Systems</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Scalable Architectures</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>AI Integrations</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Premium Interactive 3D Connected Software Ecosystem */}
          <div className="hidden lg:flex lg:col-span-5 items-center justify-center relative w-full h-[500px]">
            <motion.div
              ref={cardRef}
              style={{
                rotateX: springX,
                rotateY: springY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full max-w-[420px] aspect-square rounded-3xl border border-white/[0.06] bg-white/[0.01] backdrop-blur-3xl p-6 flex items-center justify-center shadow-2xl spotlight-border"
            >
              {/* Floating Mesh background inside the frame */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10 rounded-3xl pointer-events-none" />

              {/* Glowing core/center orb */}
              <div className="absolute w-24 h-24 rounded-full bg-cyan-500/10 blur-xl pointer-events-none" />

              {/* Floating Ecosystem Nodes */}

              {/* Node 1: Laptop (Central Client Hub) */}
              <EcosystemNode
                delay={0}
                top="46%"
                left="46%"
                title="Web Application"
                icon={<Laptop className="w-5 h-5 text-cyan-400" />}
                color="border-cyan-500/30 bg-cyan-500/5 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              />

              {/* Node 2: Database (Storage layer) */}
              <EcosystemNode
                delay={0.15}
                top="15%"
                left="18%"
                title="Database"
                icon={<Database className="w-5 h-5 text-emerald-400" />}
                color="border-emerald-500/30 bg-emerald-500/5 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              />

              {/* Node 3: Cloud Server (Deployment) */}
              <EcosystemNode
                delay={0.3}
                top="12%"
                left="72%"
                title="Cloud Deployment"
                icon={<Cloud className="w-5 h-5 text-blue-400" />}
                color="border-blue-500/30 bg-blue-500/5 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
              />

              {/* Node 4: Dashboard (Analytics visualizer) */}
              <EcosystemNode
                delay={0.45}
                top="78%"
                left="16%"
                title="Analytics"
                icon={<LayoutDashboard className="w-5 h-5 text-purple-400" />}
                color="border-purple-500/30 bg-purple-500/5 shadow-[0_0_20px_rgba(168,85,247,0.15)]"
              />

              {/* Node 5: Backend API (Node / Express Gateway) */}
              <EcosystemNode
                delay={0.6}
                top="48%"
                left="82%"
                title="Backend API"
                icon={<Cpu className="w-5 h-5 text-amber-400" />}
                color="border-amber-500/30 bg-amber-500/5 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
              />

              {/* Node 6: Mobile Application */}
              <EcosystemNode
                delay={0.75}
                top="76%"
                left="70%"
                title="Mobile Application"
                icon={<Smartphone className="w-5 h-5 text-rose-400" />}
                color="border-rose-500/30 bg-rose-500/5 shadow-[0_0_20px_rgba(244,63,94,0.15)]"
              />

              {/* SVG connection lines between nodes */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Connections from Central Hub (Client Application) */}
                <EcosystemConnection
                  fromX={210}
                  fromY={210}
                  toX={92}
                  toY={90}
                  color="rgba(6, 182, 212, 0.15)"
                  strokeDash="4 4"
                  pulseDelay={0}
                />
                <EcosystemConnection
                  fromX={210}
                  fromY={210}
                  toX={319}
                  toY={76}
                  color="rgba(6, 182, 212, 0.15)"
                  strokeDash="4 4"
                  pulseDelay={1}
                />
                <EcosystemConnection
                  fromX={210}
                  fromY={210}
                  toX={84}
                  toY={369}
                  color="rgba(6, 182, 212, 0.15)"
                  strokeDash="4 4"
                  pulseDelay={2}
                />
                <EcosystemConnection
                  fromX={210}
                  fromY={210}
                  toX={361}
                  toY={234}
                  color="rgba(6, 182, 212, 0.15)"
                  strokeDash="4 4"
                  pulseDelay={0.5}
                />
                <EcosystemConnection
                  fromX={210}
                  fromY={210}
                  toX={311}
                  toY={360}
                  color="rgba(6, 182, 212, 0.15)"
                  strokeDash="4 4"
                  pulseDelay={1.5}
                />

                {/* Infrastructure Connections */}
                <EcosystemConnection
                  fromX={92}
                  fromY={90}
                  toX={319}
                  toY={76}
                  color="rgba(16, 185, 129, 0.1)"
                  strokeDash="0"
                  pulseDelay={3}
                />
                <EcosystemConnection
                  fromX={319}
                  fromY={76}
                  toX={361}
                  toY={234}
                  color="rgba(59, 130, 246, 0.1)"
                  strokeDash="0"
                  pulseDelay={1.2}
                />
                <EcosystemConnection
                  fromX={361}
                  fromY={234}
                  toX={311}
                  toY={360}
                  color="rgba(245, 158, 11, 0.1)"
                  strokeDash="0"
                  pulseDelay={2.4}
                />
                <EcosystemConnection
                  fromX={84}
                  fromY={369}
                  toX={311}
                  toY={360}
                  color="rgba(168, 85, 247, 0.1)"
                  strokeDash="0"
                  pulseDelay={0.8}
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator pointing to next sections */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-20 pointer-events-none"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 via-cyan-500/40 to-transparent" />
      </motion.div>
    </section>
  );
};

// Sub-component for nodes in the software ecosystem visualizer
interface EcosystemNodeProps {
  icon: React.ReactNode;
  title: string;
  top: string;
  left: string;
  color: string;
  delay: number;
}

const EcosystemNode: React.FC<EcosystemNodeProps> = ({
  icon,
  title,
  top,
  left,
  color,
  delay,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: delay + 0.4,
      }}
      whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
      style={{
        top,
        left,
        transform: "translate(-50%, -50%) translateZ(40px)",
      }}
      className={`absolute flex items-center justify-center p-3 rounded-2xl border backdrop-blur-xl cursor-help z-10 group/node transition-shadow ${color}`}
    >
      {icon}

      {/* Node Tooltip Label */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded bg-zinc-950 border border-white/10 text-[10px] font-semibold text-zinc-300 tracking-wider uppercase opacity-0 pointer-events-none group-hover/node:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
        {title}
      </div>
    </motion.div>
  );
};

// Sub-component for connections linking the node components
interface EcosystemConnectionProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color: string;
  strokeDash?: string;
  pulseDelay: number;
}

const EcosystemConnection: React.FC<EcosystemConnectionProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  color,
  strokeDash = "none",
  pulseDelay,
}) => {
  return (
    <g>
      {/* Base connection path */}
      <line
        x1={fromX}
        y1={fromY}
        x2={toX}
        y2={toY}
        stroke={color}
        strokeWidth="1.2"
        strokeDasharray={strokeDash}
      />
      {/* Glowing pulse moving along the line */}
      <motion.circle
        r="2"
        fill="#22d3ee"
        style={{
          filter: "drop-shadow(0 0 4px #06b6d4)",
        }}
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: "100%" }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          delay: pulseDelay,
        }}
      >
        <animateMotion
          path={`M ${fromX} ${fromY} L ${toX} ${toY}`}
          dur="3.5s"
          repeatCount="indefinite"
          begin={`${pulseDelay}s`}
        />
      </motion.circle>
    </g>
  );
};
