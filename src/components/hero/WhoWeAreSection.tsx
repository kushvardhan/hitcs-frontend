import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Fingerprint,
  Globe,
  HandMetal,
  Palette,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const interactiveStats = [
  {
    title: "Global Excellence",
    value: "220+",
    metric: "Global Centers",
    desc: "Seamless delivery across continents with 24/7 synchronized operations.",
    icon: <Globe className="w-5 h-5 lg:w-6 h-6" />,
    graph: [40, 70, 45, 90, 65, 80],
  },
  {
    title: "Innovation Labs",
    value: "70+",
    metric: "R&D Facilities",
    desc: "Pioneering neural architectures and specialized full-stack labs.",
    icon: <Cpu className="w-5 h-5 lg:w-6 h-6" />,
    graph: [30, 40, 80, 50, 90, 100],
  },
  {
    title: "Active Solutions",
    value: "20K+",
    metric: "Live Deployments",
    desc: "Powering India's finest organizations with end-to-end digital transformation.",
    icon: <Zap className="w-5 h-5 lg:w-6 h-6" />,
    graph: [60, 50, 70, 80, 95, 110],
  },
];

const themes = [
  {
    name: "Ocean",
    primary: "from-blue-600 to-indigo-600",
    accent: "text-blue-600",
    glow: "bg-blue-400/30",
    btn: "bg-blue-50",
  },
  {
    name: "Nature",
    primary: "from-emerald-500 to-teal-600",
    accent: "text-emerald-500",
    glow: "bg-emerald-400/30",
    btn: "bg-emerald-50",
  },
  {
    name: "Royal",
    primary: "from-violet-600 to-purple-600",
    accent: "text-violet-600",
    glow: "bg-violet-400/30",
    btn: "bg-violet-50",
  },
];

/* ---------------- COMPONENT ---------------- */

function HorizonCoreCard() {
  const [index, setIndex] = useState(0);
  const [themeIdx, setThemeIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const currentTheme = themes[themeIdx];
  const activeData = interactiveStats[index];

  // Logic for swipe/navigation
  const paginate = (newDirection: number) => {
    const newIndex = index + newDirection;
    if (newIndex >= 0 && newIndex < interactiveStats.length) {
      setIndex(newIndex);
      setHasInteracted(true);
    }
  };

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x < -50) paginate(1);
    else if (info.offset.x > 50) paginate(-1);
  };

  const nextTheme = () => setThemeIdx((themeIdx + 1) % themes.length);

  return (
    <motion.div className="relative w-full max-w-[500px] mx-auto perspective-1000">
      {/* 1. DYNAMIC BACKGROUND GLOW */}
      <AnimatePresence mode="wait">
        <motion.div
          key={themeIdx}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className={`absolute -inset-4 lg:-inset-10 ${currentTheme.glow} blur-[60px] lg:blur-[100px] rounded-full z-0 transition-colors duration-1000`}
        />
      </AnimatePresence>

      {/* 2. MAIN CARD BODY */}
      <div className="h-[30rem] relative z-10 w-full bg-white/80 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col min-h-[520px] lg:min-h-[580px]">
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 4,
          }}
        />

        {/* Floating particles */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400/30 rounded-full blur-sm animate-pulse" />
          <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-purple-400/40 rounded-full blur-sm animate-pulse delay-1000" />
          <div className="absolute bottom-20 left-20 w-1 h-1 bg-indigo-400/50 rounded-full blur-sm animate-pulse delay-2000" />
        </motion.div>

        {/* HEADER: SYSTEM BAR */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/40">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextTheme}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full ${currentTheme.btn} border border-white shadow-sm transition-all`}
          >
            <Palette className={`w-3.5 h-3.5 ${currentTheme.accent}`} />
            <span
              className={`text-[10px] font-black uppercase tracking-wider ${currentTheme.accent}`}
            >
              Change Color
            </span>
          </motion.button>
        </div>

        {/* CONTENT AREA */}
        <div className="p-2 lg:p-6 flex-grow flex flex-col">
          {/* BRANDING */}
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-gradient-to-tr ${currentTheme.primary} flex items-center justify-center shadow-lg`}
            >
              <Fingerprint className="text-white w-7 h-7" />
            </motion.div>
            <div>
              <h4 className="text-slate-900 font-black text-xl lg:text-2xl tracking-tight leading-none">
                Horizon Core™
              </h4>
            </div>
          </div>

          {/* INTERACTIVE AREA */}
          <div className="relative flex-grow flex flex-col justify-center min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full cursor-grab active:cursor-grabbing"
              >
                <div className="bg-slate-50/50 rounded-[2rem] p-6 lg:p-7 border border-slate-200/50 relative overflow-hidden group/card">
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className={`p-3 lg:p-4 rounded-2xl bg-white shadow-md ${currentTheme.accent}`}
                    >
                      {activeData.icon}
                    </div>
                    <div className="text-right">
                      <motion.p
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        className="text-3xl lg:text-4xl font-black text-slate-900"
                      >
                        {activeData.value}
                      </motion.p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {activeData.metric}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-slate-900 font-bold text-lg lg:text-xl">
                      {activeData.title}
                    </h5>
                    <p className="text-slate-500 text-xs lg:text-sm leading-relaxed max-w-[90%]">
                      {activeData.desc}
                    </p>

                    {/* VISUAL GRAPH */}
                    <div className="flex items-end gap-1.5 h-16 pt-4">
                      {activeData.graph.map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: i * 0.05 }}
                          className={`flex-1 rounded-t-md bg-gradient-to-t ${currentTheme.primary} opacity-30 group-hover/card:opacity-60 transition-opacity`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* SWIPE HINT (Shows until first interaction) */}
            {!hasInteracted && (
              <motion.div
                animate={{ x: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-x-0 -bottom-2 flex justify-center pointer-events-none"
              >
                <div className="flex items-center gap-2 bg-slate-900/5 px-3 py-1 rounded-full backdrop-blur-sm">
                  <HandMetal className="w-3 h-3 text-slate-400 rotate-90" />
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                    Swipe to explore
                  </span>
                </div>
              </motion.div>
            )}
          </div>

          {/* PAGE INDICATOR & NAVIGATION */}
          <div className="mt-auto pt-6 flex items-center justify-between">
            <button
              onClick={() => paginate(-1)}
              disabled={index === 0}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-slate-100 shadow-sm disabled:opacity-20 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>

            <div className="flex gap-2.5">
              {interactiveStats.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === i ? `w-10 bg-slate-900` : `w-2 bg-slate-200`
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              disabled={index === interactiveStats.length - 1}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-slate-100 shadow-sm disabled:opacity-20 hover:bg-slate-50 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. FLOATING STATUS BADGE (Highly Visible) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute -right-4 -bottom-6 lg:-right-8 lg:-bottom-2 z-20"
      >
        <div className="bg-white p-3 lg:p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3">
          <div className="relative">
            <div
              className={`w-3 h-3 rounded-full ${currentTheme.accent.replace("text", "bg")} animate-ping absolute inset-0`}
            />
            <div
              className={`w-3 h-3 rounded-full ${currentTheme.accent.replace("text", "bg")} relative`}
            />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-900 uppercase leading-none">
              Live Solutions
            </p>
            <p className="text-[8px] font-bold text-slate-400 mt-0.5">
              24/7 Monitoring Active
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const reasons = [
  "Successfully Completed thousands of Projects",
  "Effective & Efficient Solutions",
  "Highly Qualitative Services at Affordable Price",
  "More than a decade of experience",
  "Strong Team of Professional Experts",
  "Guaranteed Satisfaction",
];

/* ---------------- SUB-COMPONENTS ---------------- */

const CountUp = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1500;
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * (end - start) + start));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */

export default function WhoWeAreSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-white/95 py-24 lg:py-32 backdrop-blur-sm"
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(59,130,246,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, rgba(147,51,234,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 80%, rgba(16,185,129,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(59,130,246,0.1) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* BACKGROUND ORBS */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-0 left-[-10%] w-[35%] h-[50%] rounded-full bg-blue-100/40 blur-[120px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 right-[-10%] w-[35%] h-[50%] rounded-full bg-indigo-200/30 blur-[120px]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[2px] w-10 bg-blue-600 rounded-full" />
              <span className="text-blue-600 font-bold text-xs tracking-[0.2em] uppercase">
                Who We Are
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight"
            >
              Horizon IT Consultancy <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                Services Pvt. Ltd.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-sm"
          >
            <p className="text-slate-600 text-lg leading-relaxed font-medium italic border-l-4 border-blue-600 pl-6">
              Horizon IT is a leading provider in Software Development and
              implementing services for India's finest organizations. Complete
              end-to-end Technology Driven Business Transformation.
            </p>
          </motion.div>
        </div>

        {/* CORE CONTENT */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT TEXT */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-slate-900">
                Why Horizon IT?
              </h3>
              <ul className="space-y-4">
                {reasons.map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 w-4 h-4 rounded-full border-2 border-blue-600 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300">
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    </div>
                    <span className="text-slate-700 font-semibold text-lg leading-tight">
                      {r}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl flex items-center gap-4 shadow-xl group relative overflow-hidden"
              >
                <span className="relative z-10">Discover Our Process</span>
                <ChevronRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                  initial={false}
                />
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)",
                    backgroundSize: "200% 100%",
                  }}
                  animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 3,
                  }}
                />
              </motion.button>
            </motion.div>
          </div>

          {/* Glass Card */}
          <HorizonCoreCard />
        </div>
      </div>
    </section>
  );
}
