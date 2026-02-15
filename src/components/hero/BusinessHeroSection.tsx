import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";

/* =========================
   TYPES & SCHEMAS
========================= */

interface SystemNode {
  id: number;
  slug: string;
  tag: string;
  title: string;
  description: string;
  status: "Operational" | "Optimizing" | "Secured";
  uptime: string;
  load: number;
  gradient: string;
  features: string[];
}

const SYSTEMS: SystemNode[] = [
  {
    id: 1,
    slug: "ARCH",
    tag: "Core Infrastructure",
    title: "Autonomous Architecture",
    description: "Self-healing, cloud-native clusters that scale dynamically based on real-time traffic demand.",
    status: "Optimizing",
    uptime: "99.998%",
    load: 12,
    gradient: "from-blue-600 via-cyan-400 to-indigo-500",
    features: ["Global VPC", "Auto-Sharding", "Edge Logic"],
  },
  {
    id: 2,
    slug: "SEC",
    tag: "Security Layer",
    title: "Quantum-Ready Security",
    description: "Zero-trust protocols paired with biometric-grade encryption and automated threat mitigation.",
    status: "Secured",
    uptime: "100.00%",
    load: 4,
    gradient: "from-emerald-600 via-teal-400 to-blue-500",
    features: ["AES-256-GCM", "MFA Flow", "Threat-AI"],
  },
  {
    id: 3,
    slug: "PERF",
    tag: "Performance Hub",
    title: "Hyper-Flow Orchestration",
    description: "Sub-100ms global latency achieved through intelligent CDN routing and cold-start prevention.",
    status: "Operational",
    uptime: "99.992%",
    load: 28,
    gradient: "from-violet-600 via-purple-400 to-blue-500",
    features: ["Low Latency", "Cache-Sync", "GPU Compute"],
  },
];

interface SystemStats {
  label: string;
  value: string;
  trend: string;
}

interface PremiumCardProps {
  title?: string;
  subtitle?: string;
  description?: string;
  stats?: SystemStats[];
}

function TitanExecutiveCard({
  title = "Neural Infrastructure",
  subtitle = "Protocol v4.0",
  description = "A high-performance computing layer designed for sub-millisecond latency and autonomous resource orchestration across global edge nodes.",
  stats = [
    { label: "Throughput", value: "1.2GB/s", trend: "+12%" },
    { label: "Latency", value: "0.8ms", trend: "-4%" },
  ],
}: PremiumCardProps) {
  // --- MOUSE TRACKING FOR 3D EFFECT ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="flex items-center justify-center p-8 bg-white">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative group w-full max-w-[420px] rounded-[40px] p-[1px] bg-gradient-to-br from-slate-200 via-slate-100 to-transparent shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-indigo-200/50"
      >
        {/* INNER CONTAINER (THE GLASS) */}
        <div 
          style={{ transform: "translateZ(50px)" }}
          className="relative h-full w-full rounded-[39px] bg-white/60 backdrop-blur-3xl overflow-hidden p-10 border border-white/80"
        >
          {/* HOLOGRAPHIC LIGHT STREAK */}
          <div className="absolute -inset-x-full top-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent group-hover:inset-x-full transition-all duration-1000 ease-in-out" />

          {/* CARD HEADER */}
          <div className="flex justify-between items-start mb-10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                  {subtitle}
                </span>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tighter">
                {title}
              </h3>
            </div>
            
            {/* MINIMALIST LOGO ELEMENT */}
            <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-white shadow-xl shadow-slate-200">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p className="text-slate-500 text-sm leading-relaxed mb-10 font-medium">
            {description}
          </p>

          {/* DATA METRICS GRID */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="p-5 rounded-3xl bg-slate-50/50 border border-slate-100/80 hover:bg-white transition-colors duration-300">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-slate-900">{stat.value}</span>
                  <span className={`text-[10px] font-bold ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-indigo-500'}`}>
                    {stat.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA / INTERACTION */}
          <button className="w-full py-4 rounded-2xl bg-slate-950 text-white text-xs font-bold uppercase tracking-widest overflow-hidden relative group/btn">
            <span className="relative z-10 transition-transform duration-300 group-hover/btn:-translate-y-10 block">Execute Protocol</span>
            <span className="relative z-10 transition-transform duration-300 translate-y-10 group-hover/btn:-translate-y-4 block text-indigo-400">Deploying...</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* RECTANGULAR DECORATIVE BLOOM (GLOW BEHIND CARD) */}
        <div className="absolute -z-10 -inset-4 bg-indigo-500/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </motion.div>
    </div>
  );
}

/* =========================
   MAIN COMPONENT
========================= */

export default function KineticEnterpriseHub() {
  const [active, setActive] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // --- Auto-Rotation Logic ---
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % SYSTEMS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-[#F8FAFC] py-24 px-6 lg:px-12 overflow-hidden selection:bg-indigo-100"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-indigo-100/40 rounded-full blur-[120px] opacity-60" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* --- LEFT: THE COMMAND CENTER GLASS --- */}
          <div className="lg:col-span-7 perspective-1000">
            <TitanExecutiveCard/>
          </div>

          {/* --- RIGHT: DYNAMIC EXECUTIVE COPY --- */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Live Enterprise Methodology
              </motion.div>

              <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter text-slate-950 leading-[0.95]">
                Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 italic font-light">Resilience.</span>
              </h2>

              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-lg text-slate-500 leading-relaxed max-w-md font-medium"
                >
                  {SYSTEMS[active].description}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button className="group relative w-full lg:w-max px-10 py-5 bg-slate-950 text-white rounded-2xl font-bold overflow-hidden shadow-2xl shadow-indigo-200 transition-transform active:scale-95">
                <span className="relative z-10 flex items-center gap-2">
                  Initialize Project <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button className="w-full lg:w-max px-10 py-5 bg-white border border-slate-200 text-slate-900 rounded-2xl font-bold hover:bg-slate-50 transition-colors">
                Technical Documentation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- MOBILE INFINITE MARQUEE --- */}
      <div className="lg:hidden mt-24 -mx-6 overflow-hidden">
        <div className="flex gap-4 animate-marquee whitespace-nowrap px-6">
          {[...SYSTEMS, ...SYSTEMS].map((s, i) => (
            <div key={i} className="inline-block w-[300px] p-6 bg-white border border-slate-200 rounded-[32px] shadow-sm">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{s.tag}</span>
              <h4 className="text-xl font-bold text-slate-900 mt-2">{s.title}</h4>
              <p className="text-sm text-slate-500 mt-2 whitespace-normal line-clamp-2">{s.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}