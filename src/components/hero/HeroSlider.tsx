import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HardDrive,
  Layers,
  Play,
  Server,
} from "lucide-react";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

const slides = [
  {
    title: "Driving Digital",
    highlight: "Innovation",
    subtitle:
      "Enterprise-grade solutions built for global scale, agility, and transformational impact across industries.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000",
    tag: "Digital Transformation",
  },
  {
    title: "Engineering the",
    highlight: "Future",
    subtitle:
      "Harnessing AI, Cloud & Automation to accelerate next-generation business growth and efficiency.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2000",
    tag: "AI & Cloud",
  },
  {
    title: "Next-Gen Enterprise",
    highlight: "Experiences",
    subtitle:
      "Smart digital platforms that scale, adapt, and deliver measurable value at every touchpoint.",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=2000",
    tag: "Enterprise Solutions",
  },
];

const industrialIcons = [
  { icon: Cpu, color: "#9F7AEA" },
  { icon: Server, color: "#3B82F6" },
  { icon: HardDrive, color: "#06B6D4" },
  { icon: Layers, color: "#22C55E" },
];

const slideIconSets = [
  [
    { icon: Cpu, color: "#9F7AEA" },
    { icon: Server, color: "#3B82F6" },
    { icon: HardDrive, color: "#06B6D4" },
    { icon: Layers, color: "#22C55E" },
    { icon: Cpu, color: "#F59E0B" },
    { icon: Server, color: "#EF4444" },
  ],
  [
    { icon: HardDrive, color: "#06B6D4" },
    { icon: Layers, color: "#22C55E" },
    { icon: Cpu, color: "#F59E0B" },
    { icon: Server, color: "#EF4444" },
    { icon: HardDrive, color: "#9F7AEA" },
    { icon: Layers, color: "#3B82F6" },
  ],
  [
    { icon: Layers, color: "#22C55E" },
    { icon: Cpu, color: "#F59E0B" },
    { icon: Server, color: "#EF4444" },
    { icon: HardDrive, color: "#9F7AEA" },
    { icon: Layers, color: "#3B82F6" },
    { icon: Cpu, color: "#06B6D4" },
  ],
];

interface IconItem {
  icon: React.ElementType;
  color: string;
  top: number;
  left: number;
  size: number;
  delay: number;
}

interface FloatingIconsProps {
  currentSlide: number;
}

export const FloatingIcons: React.FC<FloatingIconsProps> = ({
  currentSlide,
}) => {
  const icons = useMemo<IconItem[]>(() => {
    const currentIcons = slideIconSets[currentSlide] || industrialIcons;

    return currentIcons.map((item, idx) => ({
      ...item,
      top: Math.random() * 80 + 10,
      left: Math.random() * 80 + 10,
      size: Math.random() * 20 + 20,
      delay: idx * 0.5,
    }));
  }, [currentSlide]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <motion.div
            key={`${currentSlide}-${idx}`}
            className="absolute"
            style={{
              top: `${item.top}%`,
              left: `${item.left}%`,
              width: item.size,
              height: item.size,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1, 1, 0],
              y: ["0%", "10%", "-5%", "0%"],
              x: ["0%", "-5%", "10%", "0%"],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              scale: 1.3,
              rotate: [0, 20, -15, 0],
              filter: "drop-shadow(0 0 20px rgba(255,255,255,0.8))",
            }}
          >
            <IconComponent
              className="w-full h-full"
              stroke={item.color}
              strokeWidth={2}
            />
          </motion.div>
        );
      })}
    </div>
  );
};

const AUTOPLAY_MS = 8000;

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const goTo = useCallback((idx: number) => {
    setCurrent((idx + slides.length) % slides.length);
    setProgress(0);
  }, []);

  const next = useCallback(() => {
    goTo(current + 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo(current - 1);
  }, [current, goTo]);

  useEffect(() => {
    const start = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / AUTOPLAY_MS) * 100, 100);
      setProgress(pct);

      if (elapsed >= AUTOPLAY_MS) {
        next();
      }
    }, 50);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [current, next]);

  const slide = slides[current];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[85vh] md:h-screen overflow-hidden select-none"
    >
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <motion.div
            style={{ y: bgY }}
            className="absolute inset-0 will-change-transform"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: "scale(1.05)",
              }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <FloatingIcons currentSlide={current} />

      {/* Left Glassmorphic Panel */}
      <div className="relative z-10 flex h-full w-full">
        <div className="flex items-center w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
          <div className="w-full lg:w-3/5 xl:w-1/2">
            <div className="space-y-4 sm:space-y-5 md:space-y-6 relative">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 shadow-2xl"
                style={{
                  background: `radial-gradient(circle at center, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.05) 50%, transparent 100%)`,
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Tag */}
                <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide relative z-10 text-white/90 drop-shadow-[0_0_10px_rgba(0,0,0,0.4)]">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  {slide.tag}
                </span>

                {/* Heading */}
                <h1
                  className="font-extrabold leading-[1.08] tracking-tight mt-3 sm:mt-4 relative z-10 text-white drop-shadow-[0_0_12px_rgba(0,0,0,0.6)]"
                  style={{
                    fontSize: "clamp(1.8rem, 5vw, 4.5rem)",
                    WebkitTextStroke: "0.5px rgba(255,255,255,0.7)",
                  }}
                >
                  <span>{slide.title} </span>
                  <span className="bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    {slide.highlight}
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl max-w-lg leading-relaxed mt-2 relative z-10 drop-shadow-[0_0_6px_rgba(0,0,0,0.5)]">
                  {slide.subtitle}
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-5 relative z-10">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Explore Solutions
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base glass-strong text-white/90 hover:bg-white/30 transition-all duration-300"
                  >
                    <Play className="w-4 h-4" />
                    Watch Video
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>


      {/* Bottom Controls & Progress */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-0 w-full z-20 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          {/* Slide Indicators */}
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1 sm:h-1.5 rounded-full transition-all duration-500 ${
                  i === current
                    ? "w-8 sm:w-10 bg-white"
                    : "w-3 sm:w-4 bg-white/20 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full glass-strong flex items-center justify-center text-white/80 hover:text-white transition-colors shadow-lg"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full glass-strong flex items-center justify-center text-white/80 hover:text-white transition-colors shadow-lg"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-[1400px] mx-auto mt-3 sm:mt-4">
          <div className="h-[2px] w-full bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 rounded-full transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
