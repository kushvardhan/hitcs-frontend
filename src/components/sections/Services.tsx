import React, { useState, useEffect, useRef, type ReactElement } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  ShoppingCart,
  Search,
  Smartphone,
  Server,
  Layers,
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Globe,
  Cpu,
  MousePointer2,
} from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaPhp,
  FaFigma,
  FaWordpress,
  FaShopify,
  FaGoogle,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiAdobephotoshop,
  SiAdobexd,
  SiFirebase,
  SiRedux,
} from "react-icons/si";
import type { IconType } from "react-icons/lib";

/* ---------------- DATA ---------------- */

type ServiceTool = {
  icon: IconType;
  name: string;
  color: string;
};

type Service = {
  id: string;
  title: string;
  short: string;
  desc: string;
  icon: ReactElement;
  accent: string;
  feature: string;
  stats: string;
  tools: ServiceTool[];
  visual: ReactElement;
};

const services = [
  {
    id: "01",
    title: "Software & Web",
    short: "Architecture",
    desc: "Enterprise-grade ecosystems engineered for global scale and sub-second latency.",
    icon: <Layers />,
    accent: "bg-blue-600",
    feature: "Microservices Ready",
    stats: "99.9% Uptime",
    tools: [
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: SiNextdotjs, name: "Next.js", color: "#000" },
      { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
      { icon: FaNodeJs, name: "NodeJS", color: "#68A063" },
      { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
      { icon: FaPhp, name: "PHP", color: "#777BB4" },
    ],
    visual: (
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -right-20 -top-20 w-64 h-64 border border-blue-500/20 rounded-full border-dashed"
      />
    ),
  },

  {
    id: "02",
    title: "App Development",
    short: "iOS & Android",
    desc: "Gesture-driven applications that prioritize user retention and fluid interaction.",
    icon: <Smartphone />,
    accent: "bg-indigo-600",
    feature: "Native Performance",
    stats: "60 FPS Fluidity",
    tools: [
      { icon: FaReact, name: "React Native", color: "#61DAFB" },
      { icon: SiFirebase, name: "Firebase", color: "#FFCA28" },
      { icon: SiRedux, name: "Redux", color: "#764ABC" },
    ],
    visual: (
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <div className="w-40 h-80 border-4 border-indigo-500 rounded-[3rem]" />
      </div>
    ),
  },

  {
    id: "03",
    title: "E-Commerce",
    short: "Conversion Engine",
    desc: "Transactional powerhouses designed to maximize AOV through psychological UI patterns.",
    icon: <ShoppingCart />,
    accent: "bg-purple-600",
    feature: "One-Tap Checkout",
    stats: "+40% Conversion",
    tools: [
      { icon: FaShopify, name: "Shopify", color: "#95BF47" },
      { icon: FaWordpress, name: "WordPress", color: "#21759B" },
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: FaNodeJs, name: "NodeJS", color: "#68A063" },
    ],
    visual: (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#8B5CF6_0%,transparent_50%)] opacity-20" />
    ),
  },

  {
    id: "04",
    title: "UI/UX Design",
    short: "Visual Identity",
    desc: "Merging cognitive psychology with aesthetic brilliance to create unforgettable brands.",
    icon: <Monitor />,
    accent: "bg-pink-600",
    feature: "Human-Centric",
    stats: "Award Winning",
    tools: [
      { icon: FaFigma, name: "Figma", color: "#F24E1E" },
      { icon: SiAdobephotoshop, name: "Photoshop", color: "#31A8FF" },
      { icon: SiAdobexd, name: "Adobe XD", color: "#FF61F6" },
    ],
    visual: (
      <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-pink-500/10 to-transparent" />
    ),
  },

  {
    id: "05",
    title: "Cloud Hosting",
    short: "Infrastructure",
    desc: "Auto-scaling infrastructure with enterprise security and zero-downtime deployments.",
    icon: <Server />,
    accent: "bg-amber-600",
    feature: "Edge Computing",
    stats: "Zero Latency",
    tools: [
      { icon: SiFirebase, name: "Firebase", color: "#FFCA28" },
      { icon: FaNodeJs, name: "NodeJS", color: "#68A063" },
      { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
    ],
    visual: (
      <Cpu className="absolute -right-10 top-10 w-40 h-40 text-amber-500/10 rotate-12" />
    ),
  },

  {
    id: "06",
    title: "SEO & Growth",
    short: "Authority Builder",
    desc: "Strategic search optimization that transforms visibility into a long-term capital asset.",
    icon: <Search />,
    accent: "bg-emerald-600",
    feature: "Data Driven",
    stats: "Top 0.1% Focus",
    tools: [
      { icon: FaGoogle, name: "Google Analytics", color: "#EA4335" },
      { icon: FaWordpress, name: "WordPress SEO", color: "#21759B" },
    ],
    visual: (
      <Globe className="absolute -right-20 -bottom-20 w-80 h-80 text-emerald-500/10 animate-pulse" />
    ),
  },
];

export default function PremiumServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const AUTO_PLAY_DURATION = 6000;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, AUTO_PLAY_DURATION);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleManualClick = (index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="relative min-h-screen bg-[#F8FAFC] py-24 px-6 lg:px-12 flex items-center justify-center overflow-hidden font-sans">
      {/* KINETIC BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-20 left-10 w-96 h-96 bg-blue-100/50 blur-[100px] rounded-full"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-100/40 blur-[120px] rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* UPPER HEADER */}
        <div className="mb-20 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-slate-200 px-4 py-2 rounded-full mb-6 shadow-sm"
          >
            <Sparkles className="text-blue-600" size={14} />
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-500">
              Industry Excellence
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[0.9]">
            Solutions <span className="text-blue-600">Reimagined.</span>
          </h2>
        </div>

        {/* MAIN DECK CONTAINER */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* LEFT: COMMAND MENU */}
          <div className="w-full lg:w-[35%] grid grid-cols-2 lg:grid-cols-1 gap-3">
            {services.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleManualClick(idx)}
                className={`relative group flex items-center justify-between p-5 rounded-3xl transition-all duration-500 border ${
                  activeIndex === idx
                    ? "bg-slate-900 border-slate-900 shadow-2xl shadow-slate-300 scale-[1.02]"
                    : "bg-white/50 border-slate-200 hover:border-slate-300 backdrop-blur-sm"
                }`}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <span
                    className={`text-[10px] font-black transition-colors ${activeIndex === idx ? "text-blue-400" : "text-slate-400"}`}
                  >
                    {item.id}
                  </span>
                  <h3
                    className={`text-sm font-bold tracking-tight transition-colors ${activeIndex === idx ? "text-white" : "text-slate-700"}`}
                  >
                    {item.short}
                  </h3>
                </div>

                {activeIndex === idx && (
                  <motion.div
                    layoutId="circle-progress"
                    className="relative w-6 h-6 z-10"
                  >
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="transparent"
                        className="text-slate-700"
                      />
                      <motion.circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="transparent"
                        strokeDasharray="62.8"
                        initial={{ strokeDashoffset: 62.8 }}
                        animate={{ strokeDashoffset: isAutoPlaying ? 0 : 62.8 }}
                        transition={{
                          duration: AUTO_PLAY_DURATION / 1000,
                          ease: "linear",
                        }}
                        className="text-blue-400"
                      />
                    </svg>
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          {/* RIGHT: THE CINEMA PORTAL */}
          <div className="w-full lg:w-[60%] min-h-[500px] lg:h-[550px] relative px-2 sm:px-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 30, scale: 0.95, rotateX: -5 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: -30, scale: 0.95, filter: "blur(15px)" }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1], // Custom "Expo" ease for premium feel
                }}
                className="relative w-full h-full bg-white/70 backdrop-blur-2xl rounded-[3rem] lg:rounded-[4rem] p-8 lg:p-14 border border-white shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col justify-between"
                style={{ perspective: "1200px" }}
              >
                {/* 1. PREMIUM GLASS SPECULAR HIGHLIGHT (The "Shine") */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute -inset-px rounded-[inherit] border border-gradient-to-b from-white to-transparent opacity-50" />

                {/* 2. DYNAMIC BACKGROUND VISUAL (Service Specific) */}
                <div className="absolute inset-0 pointer-events-none z-0">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                  >
                    {services[activeIndex].visual}
                  </motion.div>
                </div>

                {/* 3. TOP CONTENT LAYER */}
                <div className="relative z-10 flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className={`w-13 h-13 lg:w-16 lg:h-16 rounded-3xl ${services[activeIndex].accent} text-white flex items-center justify-center shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)]`}
                    >
                      {React.cloneElement(
                        services[activeIndex].icon as React.ReactElement<{
                          size?: number;
                          strokeWidth?: number;
                        }>,
                        { size: 30, strokeWidth: 1.5 },
                      )}
                    </motion.div>

                    <div className="text-right hidden sm:block">
                      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 block mb-1">
                        Status
                      </span>
                      <div className="flex items-center gap-2 justify-end">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <p className="text-slate-900 font-bold text-xs uppercase tracking-tight">
                          {services[activeIndex].feature}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[0.95]"
                    >
                      {services[activeIndex].title}
                    </motion.h3>

                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-slate-500 text-regular lg:text-lg leading-relaxed font-medium max-w-lg"
                    >
                      {services[activeIndex].desc}
                    </motion.p>
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center relative z-10">
                  <div className="flex flex-wrap gap-5 justify-center max-w-xl">
                    {services[activeIndex].tools.map((tool, i) => {
                      const Icon = tool.icon;

                      return (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.1, y: -6 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="group relative"
                        >
                          <div
                            className="
            w-12 h-12 lg:w-14 lg:h-14
            rounded-2xl
            bg-white/60
            backdrop-blur-xl
            border border-white
            shadow-[0_10px_30px_rgba(0,0,0,0.08)]
            flex items-center justify-center
            transition-all duration-300
            group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]
          "
                          >
                            <Icon
                              size={26}
                              style={{ color: tool.color }}
                              className="group-hover:scale-110 transition"
                            />
                          </div>

                          {/* tooltip */}
                          <div
                            className="
            absolute -bottom-8 left-1/2 -translate-x-1/2
            opacity-0 group-hover:opacity-100
            transition text-xs font-semibold
            bg-black text-white px-1 py-1 rounded-md
          "
                          >
                            {tool.name}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. INTERACTIVE FOOTER LAYER */}
                <div className="relative z-10 pt-10 mt-auto border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-6 self-start sm:self-center">
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">
                        Performance
                      </p>
                      <p className="text-slate-900 font-bold text-md">
                        {services[activeIndex].stats}
                      </p>
                    </div>
                    <div className="h-8 w-px bg-slate-100 hidden sm:block" />
                    <div className="hidden sm:block">
                      <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">
                        Methodology
                      </p>
                      <p className="text-slate-900 font-bold text-xs italic">
                        Agile v4.0
                      </p>
                    </div>
                  </div>

                  <button className="group relative w-full sm:w-auto px-7 py-3 bg-slate-900 overflow-hidden text-white rounded-[2rem] font-bold text-md transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] hover:-translate-y-1 active:scale-95">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Start Project{" "}
                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-2 transition-transform duration-500"
                      />
                    </span>
                  </button>
                </div>

                {/* 5. LUXURY GRAIN OVERLAY */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              </motion.div>
            </AnimatePresence>

            {/* 6. PAGINATION INDICATOR (Modern Dots) */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3">
              {services.map((_, i) => (
                <div
                  key={i}
                  className="relative flex items-center justify-center w-4 h-4"
                >
                  {activeIndex === i && (
                    <motion.div
                      layoutId="activeDot"
                      className="absolute inset-0 bg-blue-100 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  <div
                    className={`relative z-10 w-1.5 h-1.5 rounded-full transition-colors duration-500 ${activeIndex === i ? "bg-blue-600" : "bg-slate-300"}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
