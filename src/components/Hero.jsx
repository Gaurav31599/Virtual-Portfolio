import { ArrowDownRight, Download, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import HeroScene from "./HeroScene.jsx";
import { profile } from "../data/profile.js";

function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100vh-68px)] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,13,0.96)_0%,rgba(5,7,13,0.82)_42%,rgba(5,7,13,0.32)_100%)] lg:bg-[linear-gradient(90deg,rgba(5,7,13,0.98)_0%,rgba(5,7,13,0.88)_42%,rgba(5,7,13,0.28)_100%)]" />
      <div className="section-shell relative grid min-h-[calc(100vh-68px)] items-center gap-10 py-16 lg:grid-cols-[1fr_0.92fr]">
        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="mb-5 inline-flex rounded border border-signal/25 bg-signal/10 px-3 py-1 text-sm font-medium text-signal">
            Intelligence command table
          </p>
          <h1 className="text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-2xl font-medium text-slate-100 md:text-3xl">{profile.title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-steel">
            Four domains. One integrated intelligence system for finance risk, healthcare operations, manufacturing
            performance, and KPI-driven decision-making.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={profile.github} className="btn-secondary" target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a href={profile.linkedin} className="btn-secondary" target="_blank" rel="noreferrer">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a href={profile.cv} className="btn-secondary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </div>
          <div className="mt-9 grid max-w-3xl grid-cols-2 gap-2 text-sm text-slate-300 sm:grid-cols-4">
            {["Finance Risk", "Healthcare Ops", "Manufacturing OEE", "Performance KPIs"].map((item) => (
              <span key={item} className="rounded border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
        <HeroScene />
      </div>
    </section>
  );
}

export default Hero;
