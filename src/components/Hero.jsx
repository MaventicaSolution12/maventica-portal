import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import NeuralMeshCanvas from "./NeuralMeshCanvas";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[calc(100vh-5rem)] flex flex-col items-center justify-between px-6 sm:px-10 pt-16 pb-6 bg-[#040b1c]"
    >
      {/* Live Animated Neural Network Wave Canvas */}
      <NeuralMeshCanvas />

      {/* Spacer for vertical optical balance */}
      <div className="h-4" />

      {/* Centered Enterprise Headline + Circular Arrow CTA (Orion Style) */}
      <div className="relative z-10 max-w-5xl mx-auto text-center my-auto">
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-5xl lg:text-[3.65rem] font-normal text-white tracking-tight leading-[1.18]"
        >
          We are a talent and{" "}
          <span className="font-semibold text-orange-400">AI-enabled</span>
          <br className="hidden sm:block" /> enterprise staffing &amp; recruitment partner
        </motion.h1>

        {/* Circular Outline Arrow CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#jobs"
            aria-label="Explore Opportunities"
            className="group inline-flex items-center justify-center w-14 h-14 rounded-full border border-white/60 hover:border-orange-400 hover:bg-orange-500 text-white transition-all duration-300 shadow-lg"
          >
            <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* Subtle Secondary Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 flex items-center justify-center gap-6 text-xs font-semibold tracking-[0.14em] uppercase text-slate-300"
        >
          <a href="#jobs" className="hover:text-orange-400 transition">
            Explore Open Roles
          </a>
          <span className="text-white/25">•</span>
          <a href="#contact" className="hover:text-orange-400 transition">
            Request Talent
          </a>
        </motion.div>
      </div>

      {/* Bottom Center Vertical Animated Scroll Line (Orion Style) */}
      <a
        href="#services"
        aria-label="Scroll down"
        className="relative z-10 flex flex-col items-center pt-4 group"
      >
        <div className="w-[1.5px] h-12 bg-white/20 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-orange-400 to-white"
          />
        </div>
      </a>
    </section>
  );
}