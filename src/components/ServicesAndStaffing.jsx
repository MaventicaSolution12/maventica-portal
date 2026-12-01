import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  Globe,
  Sparkles,
  Users,
} from "lucide-react";

const AUTO_SLIDE_MS = 4500;

const SLIDES = [
  {
    id: "it-recruitment",
    indexLabel: "01",
    category: "IT RECRUITMENT & PODS",
    title: "Engineering, Cloud, Data & AI Talent",
    shortLine: "Full-stack, backend, QA, DevOps, and dedicated product squads.",
    stat: "48h",
    statLabel: "Curated Shortlist Turnaround",
    icon: Cpu,
    points: [
      "Pre-vetted engineers across modern web, cloud, data, and AI stacks",
      "Dedicated sprint-ready pods aligned with your delivery leads",
      "Structured technical screening for high offer acceptance",
    ],
  },
  {
    id: "non-it-staffing",
    indexLabel: "02",
    category: "NON-IT & ENTERPRISE STAFFING",
    title: "Finance, HR, Sales, Operations & RPO",
    shortLine: "Scalable contract, contract-to-hire, and direct placement programs.",
    stat: "96%",
    statLabel: "Post-Placement Retention",
    icon: Users,
    points: [
      "Specialized talent across corporate operations, finance, sales, and HR",
      "Flexible Contract, Contract-to-Hire (C2H), and permanent hiring",
      "Seamless onboarding support and transparent hiring funnel",
    ],
  },
  {
    id: "executive-consulting",
    indexLabel: "03",
    category: "EXECUTIVE SEARCH & CONSULTING",
    title: "Leadership Hiring & Talent Advisory",
    shortLine: "Strategic search for key leaders and recruitment process optimization.",
    stat: "10+",
    statLabel: "Years Domain & Hiring Depth",
    icon: Briefcase,
    points: [
      "Targeted leadership and niche domain talent mapping",
      "Hiring strategy consulting to reduce time-to-hire bottlenecks",
      "Dedicated recruitment advisors with clear milestone tracking",
    ],
  },
  {
    id: "global-delivery",
    indexLabel: "04",
    category: "GLOBAL & SCALABLE WORKFORCE",
    title: "Multi-Region Talent & Delivery Scale",
    shortLine: "Cross-time-zone staffing and distributed workforce enablement.",
    stat: "24/7",
    statLabel: "Pipeline & Coordination Rhythm",
    icon: Globe,
    points: [
      "Distributed hiring across enterprise hubs and remote/hybrid models",
      "Consistent candidate experience and clear stakeholder reporting",
      "Built to scale effortlessly as client roadmaps expand",
    ],
  },
];

export default function ServicesAndStaffing() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const currentSlide = SLIDES[activeIndex];
  const ActiveIcon = currentSlide.icon;

  // Continuous auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 8).toFixed(2)),
      y: Number((nx * 10).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="services"
      className="relative bg-[#040b1c] text-white py-24 sm:py-32 px-4 sm:px-8 lg:px-14 overflow-hidden border-t border-white/10"
    >
      {/* Ambient Navy & Orange Depth Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-6 w-[560px] h-[560px] rounded-full bg-orange-500/12 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 w-[520px] h-[420px] rounded-full bg-[#0c2d6b]/45 blur-[130px]"
      />

      <div className="relative max-w-[1320px] mx-auto space-y-14">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-orange-500">
              <span className="w-6 h-[1.5px] bg-orange-500" />
              <span>Services &amp; Staffing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.12]">
              Slide through how we{" "}
              <span className="text-orange-500">power modern teams</span>
            </h2>
          </div>

          <span className="text-xs font-mono tracking-widest text-slate-400 self-start lg:self-auto">
            {currentSlide.indexLabel} / 0{SLIDES.length}
          </span>
        </div>

        {/* Main 3D Showcase Layout */}
        <div
          id="staffing"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left 5 Columns: Slide Selector + Auto-Filling Line */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative w-full text-left rounded-2xl p-5 transition-all duration-300 cursor-pointer border overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-r from-[#0b2559] to-[#07193d] border-orange-500/85 shadow-[0_16px_40px_rgba(249,115,22,0.16)]"
                      : "bg-[#07193d]/40 hover:bg-[#07193d]/75 border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`text-xs font-mono font-bold ${
                            isActive ? "text-orange-400" : "text-slate-400"
                          }`}
                        >
                          {slide.indexLabel}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                          {slide.category}
                        </span>
                      </div>
                      <h3
                        className={`text-base sm:text-lg font-bold transition-colors ${
                          isActive
                            ? "text-white"
                            : "text-slate-200 group-hover:text-white"
                        }`}
                      >
                        {slide.title}
                      </h3>
                      <p className="text-xs text-slate-300/80 line-clamp-1">
                        {slide.shortLine}
                      </p>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-300 ${
                        isActive
                          ? "text-orange-400 translate-x-0.5"
                          : "text-slate-500 group-hover:text-orange-400 group-hover:translate-x-1"
                      }`}
                    />
                  </div>

                  {/* Continuous Line Progress Bar */}
                  <div className="mt-4 h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                    {isActive && (
                      <motion.div
                        key={slide.id}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: AUTO_SLIDE_MS / 1000,
                          ease: "linear",
                        }}
                        className="h-full bg-orange-500"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Layered 3D Perspective Stage */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: "1200px" }}
            className="lg:col-span-7 relative"
          >
            {/* Back 3D Depth Layer */}
            <div
              aria-hidden="true"
              style={{
                transform: `rotateX(${tilt.x * 0.6}deg) rotateY(${
                  tilt.y * 0.6
                }deg) translateZ(-28px) translate3d(10px, 12px, 0)`,
              }}
              className="hidden sm:block absolute inset-0 rounded-3xl bg-[#07193d]/45 border border-orange-500/20 transition-transform duration-200 ease-out pointer-events-none"
            />

            {/* Main 3D Tilting Card */}
            <div
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
              className="relative h-full min-h-[430px] rounded-3xl bg-gradient-to-br from-[#0b265e] via-[#061533] to-[#040b1c] border border-white/15 p-7 sm:p-10 overflow-hidden flex flex-col justify-between shadow-[0_28px_80px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out"
            >
              {/* Perspective Grid Floor / Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* 3D Floating Orange Accent Orb */}
              <div
                aria-hidden="true"
                style={{ transform: "translateZ(35px)" }}
                className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-orange-500/25 blur-[95px]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: 34, rotateY: 6 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -34, rotateY: -6 }}
                  transition={{ duration: 0.36, ease: "easeOut" }}
                  style={{ transform: "translateZ(24px)" }}
                  className="relative z-10 space-y-7"
                >
                  {/* Top Badge + Floating 3D Metric Chip */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/35 text-orange-300 text-xs font-semibold tracking-wider uppercase">
                      <ActiveIcon className="w-4 h-4 text-orange-400" />
                      <span>{currentSlide.category}</span>
                    </div>

                    <div
                      style={{ transform: "translateZ(40px)" }}
                      className="flex items-baseline gap-2.5 bg-[#040b1c]/85 border border-orange-500/30 rounded-xl px-4 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                    >
                      <span className="text-2xl sm:text-3xl font-extrabold text-orange-500">
                        {currentSlide.stat}
                      </span>
                      <span className="text-[11px] text-slate-300 max-w-[120px] leading-tight">
                        {currentSlide.statLabel}
                      </span>
                    </div>
                  </div>

                  {/* Slide Headline & Summary */}
                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-[1.18]">
                      {currentSlide.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                      {currentSlide.shortLine}
                    </p>
                  </div>

                  {/* Key Points */}
                  <div className="space-y-3 pt-1">
                    {currentSlide.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Slide Indicators + CTA */}
              <div
                style={{ transform: "translateZ(20px)" }}
                className="relative z-10 pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-2">
                  {SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        i === activeIndex
                          ? "w-8 bg-orange-500"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href="#jobs"
                    className="text-xs font-semibold text-slate-300 hover:text-white transition"
                  >
                    Open Roles
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white text-xs font-bold uppercase tracking-wider transition shadow-lg shadow-orange-500/25"
                  >
                    <span>Request Talent</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Subtle Capability Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-slate-400 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span>
              Engagement Models: Contract Staffing • Contract-to-Hire • Direct Placement • Talent Consulting
            </span>
          </div>
          <a
            href="#industries"
            className="text-orange-400 hover:text-orange-300 font-semibold inline-flex items-center gap-1 transition"
          >
            <span>Explore Industries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}