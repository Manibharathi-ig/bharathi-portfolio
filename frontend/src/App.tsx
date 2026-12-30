


import { Routes, Route } from "react-router-dom";
import DigitalCard from "./pages/DigitalCard";

import Dashboard from "./pages/Dashboard";

import Login from "./pages/Login";
import { Navbar } from "./components/Layout/Navbar";
import { Footer } from "./components/Layout/Footer";
import { Hero } from "./components/Sections/Hero";
import { About } from "./components/Sections/About";
// import { WhyWorkWithMe } from "./components/Sections/WhyWorkWithMe";
import { Skills } from "./components/Sections/Skills";
import { Projects } from "./components/Sections/Projects";
import { Services } from "./components/Sections/Services";
import { Experience } from "./components/Sections/Experience";
import { Contact } from "./components/Sections/Contact";
// import ParticleBackground from "./components/Background/ParticleBackground._oldtsx";
import HeroBackground from "./components/Background/herobackground";
import CustomCursor from "./components/UI/CustomCursor";
import "./styles/premium-effects.css";


function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white relative selection:bg-cyan-500/30">
      <HeroBackground />
      <CustomCursor />

      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        {/* <WhyWorkWithMe/> */}
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
       <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/card" element={<DigitalCard />} />
    </Routes>
  );
}