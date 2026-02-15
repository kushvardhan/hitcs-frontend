"use client"

import React, { useEffect, useState, useRef, useCallback } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useInView,
} from "framer-motion"

/* ─────────── DESIGN TOKENS ─────────── */
const PURPLE = "#7C3AED"
const PINK = "#EC4899"
const BLUE = "#3B82F6"
const INK = "#0C0617"
const SLATE = "#64748B"

/* ─────────── SERVICE DATA ─────────── */
const services = [
  {
    id: "strategy",
    num: "01",
    title: "Strategy & Consulting",
    headline: "Transform vision into measurable outcomes",
    description:
      "We align technology investments with your business strategy, delivering roadmaps that create competitive advantage and sustainable growth.",
    tags: ["Digital Roadmap", "Tech Audit", "Business Analysis", "ROI Modeling"],
    accent: PURPLE,
    metric: { value: "3.2x", label: "Avg. ROI Increase" },
    dashElements: [
      { label: "Revenue Growth", value: 87, color: PURPLE },
      { label: "Cost Reduction", value: 64, color: PINK },
      { label: "Market Reach", value: 92, color: BLUE },
    ],
  },
  {
    id: "engineering",
    num: "02",
    title: "Engineering & Development",
    headline: "Build products that scale globally",
    description:
      "Full-stack engineering with modern architectures. From microservices to cloud-native platforms, we build software that performs at enterprise scale.",
    tags: ["Cloud Native", "Microservices", "CI/CD", "DevOps"],
    accent: PINK,
    metric: { value: "99.9%", label: "Uptime SLA" },
    dashElements: [
      { label: "Sprint Velocity", value: 94, color: PINK },
      { label: "Code Quality", value: 97, color: PURPLE },
      { label: "Deploy Freq.", value: 88, color: BLUE },
    ],
  },
  {
    id: "ai",
    num: "03",
    title: "AI & Intelligent Automation",
    headline: "Unlock intelligence at every touchpoint",
    description:
      "Enterprise AI solutions from predictive analytics to process automation. We help you harness machine learning to drive decisions and efficiency.",
    tags: ["ML/AI", "GenAI", "Process Mining", "Predictive Analytics"],
    accent: BLUE,
    metric: { value: "45%", label: "Efficiency Gain" },
    dashElements: [
      { label: "Automation Rate", value: 76, color: BLUE },
      { label: "Accuracy", value: 98, color: PURPLE },
      { label: "Processing Speed", value: 91, color: PINK },
    ],
  },
]

/* ─────────── ANIMATED BAR CHART INSIDE GLASS PANELS ─────────── */
function MiniDashboard({
  elements,
  accent,
  isVisible,
}: {
  elements: { label: string; value: number; color: string }[]
  accent: string
  isVisible: boolean
}) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {elements.map((el, i) => (
        <div key={el.label} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium tracking-wide" style={{ color: SLATE }}>
              {el.label}
            </span>
            <motion.span
              className="text-[11px] font-bold font-display tabular-nums"
              style={{ color: el.color }}
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
            >
              {el.value}%
            </motion.span>
          </div>
          <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.04)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${el.color}, ${el.color}88)`,
                transformOrigin: "left",
              }}
              initial={{ scaleX: 0 }}
              animate={isVisible ? { scaleX: el.value / 100 } : { scaleX: 0 }}
              transition={{ delay: 0.4 + i * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      ))}
      {/* Pulse dot indicator */}
      <div className="flex items-center gap-2 pt-1">
        <span className="relative flex h-2 w-2">
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: accent }}
            animate={{ scale: [1, 1.8, 1], opacity: [0.75, 0, 0.75] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: accent }} />
        </span>
        <span className="text-[10px] font-medium" style={{ color: accent }}>
          Live metrics
        </span>
      </div>
    </div>
  )
}

/* ─────────── INDIVIDUAL SERVICE ROW ─────────── */
function ServiceRow({
  service,
  index,
  isActive,
  onActivate,
}: {
  service: (typeof services)[0]
  index: number
  isActive: boolean
  onActivate: () => void
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(rowRef, { once: true, margin: "-50px" })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 25 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 25 })
  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${springX}px ${springY}px, ${service.accent}08, transparent 60%)`

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!rowRef.current) return
      const rect = rowRef.current.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    },
    [mouseX, mouseY]
  )

  return (
    <motion.div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      onClick={onActivate}
      className="group relative cursor-pointer"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Cursor spotlight layer */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlightBg }}
        aria-hidden
      />

      {/* Main content wrapper */}
      <motion.div
        className="relative overflow-hidden rounded-3xl transition-all duration-700"
        style={{
          background: isActive ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: `1px solid ${isActive ? service.accent + "30" : "rgba(255,255,255,0.6)"}`,
          boxShadow: isActive
            ? `0 24px 80px -16px ${service.accent}18, 0 0 0 1px ${service.accent}12, inset 0 1px 0 rgba(255,255,255,0.9)`
            : "0 2px 16px -4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.7)",
        }}
        animate={{
          scale: isActive ? 1 : 1,
        }}
        whileHover={{
          boxShadow: isActive
            ? `0 32px 80px -12px ${service.accent}22, 0 0 0 1px ${service.accent}20, inset 0 1px 0 rgba(255,255,255,0.9)`
            : `0 16px 48px -8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.8)`,
        }}
        transition={{ duration: 0.5 }}
      >
        {/* Gradient accent line at top */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
            transformOrigin: "left",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />

        <div className="p-5 sm:p-6 lg:p-8">
          {/* Top: Number + Title + Metric row */}
          <div className="flex items-start gap-4 sm:gap-6 lg:gap-8">
            {/* Giant number */}
            <motion.span
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-none select-none shrink-0"
              style={{
                color: isActive ? service.accent : "rgba(0,0,0,0.06)",
                transition: "color 0.6s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              {service.num}
            </motion.span>

            {/* Center: Title + Description */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h3
                  className="text-lg sm:text-xl lg:text-2xl font-bold font-display tracking-tight"
                  style={{ color: INK }}
                >
                  {service.title}
                </h3>
                {/* Expand indicator */}
                <motion.div
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: isActive ? service.accent + "15" : "rgba(0,0,0,0.04)",
                    color: isActive ? service.accent : SLATE,
                  }}
                  animate={{ rotate: isActive ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 5l3 3 3-3" />
                  </svg>
                </motion.div>
              </div>

              <motion.p
                className="mt-1 text-sm sm:text-base leading-relaxed max-w-xl"
                style={{ color: isActive ? "#334155" : SLATE }}
                animate={{ color: isActive ? "#334155" : SLATE }}
                transition={{ duration: 0.5 }}
              >
                {service.headline}
              </motion.p>
            </div>

            {/* Right: Key metric (hidden on small screens) */}
            <motion.div
              className="hidden md:flex flex-col items-end shrink-0 text-right"
              animate={{ opacity: isActive ? 1 : 0.4 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-2xl lg:text-3xl font-extrabold font-display" style={{ color: service.accent }}>
                {service.metric.value}
              </span>
              <span className="text-[11px] font-medium mt-0.5" style={{ color: SLATE }}>
                {service.metric.label}
              </span>
            </motion.div>
          </div>

          {/* Expandable detail panel */}
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-6 lg:pt-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
                  {/* Left: Description + tags */}
                  <div className="flex-1 space-y-5">
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="text-sm sm:text-[15px] leading-relaxed"
                      style={{ color: "#475569" }}
                    >
                      {service.description}
                    </motion.p>

                    {/* Tags */}
                    <motion.div
                      className="flex flex-wrap gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {service.tags.map((tag, ti) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + ti * 0.06, type: "spring", stiffness: 400, damping: 25 }}
                          className="px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium"
                          style={{
                            background: service.accent + "0A",
                            color: service.accent,
                            border: `1px solid ${service.accent}18`,
                          }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      <motion.button
                        whileHover={{ x: 4, gap: "12px" }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 text-sm font-semibold font-display transition-colors"
                        style={{ color: service.accent }}
                      >
                        Explore service
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Right: Glass dashboard panel */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full lg:w-72 xl:w-80 shrink-0"
                  >
                    <div
                      className="rounded-2xl p-5 relative overflow-hidden"
                      style={{
                        background: "rgba(255,255,255,0.65)",
                        backdropFilter: "blur(24px)",
                        WebkitBackdropFilter: "blur(24px)",
                        border: `1px solid ${service.accent}15`,
                        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.8), 0 8px 32px -8px ${service.accent}10`,
                      }}
                    >
                      {/* Inner glow */}
                      <div
                        className="absolute -top-8 -right-8 w-24 h-24 rounded-full pointer-events-none"
                        style={{ background: service.accent + "0C", filter: "blur(20px)" }}
                        aria-hidden
                      />
                      <div className="relative z-10 flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold" style={{ color: INK }}>
                          Performance
                        </span>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                          style={{ background: service.accent + "12", color: service.accent }}
                        >
                          Real-time
                        </span>
                      </div>
                      <div className="relative z-10">
                        <MiniDashboard elements={service.dashElements} accent={service.accent} isVisible={isActive} />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─────────── FLOATING PARTICLE ─────────── */
function Particle({ color, size, x, y, dur }: { color: string; size: number; x: string; y: string; dur: number }) {
  return (
    <motion.div
      aria-hidden
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: color,
        filter: `blur(${size * 0.6}px)`,
      }}
      animate={{
        y: [0, -20, 10, -15, 0],
        x: [0, 15, -10, 8, 0],
        scale: [1, 1.08, 0.95, 1.03, 1],
        opacity: [0.6, 0.8, 0.5, 0.7, 0.6],
      }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
    />
  )
}

/* ─────────── SECTION HEADER ─────────── */
function SectionHeader() {
  const headRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(headRef, { once: true, margin: "-80px" })

  return (
    <div ref={headRef} className="text-center mb-16 sm:mb-20 lg:mb-24 relative z-10">
      {/* Eyebrow */}
      <motion.div
        className="flex items-center justify-center gap-3 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="h-px w-8 origin-right"
          style={{ background: `linear-gradient(90deg, transparent, ${PURPLE})` }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        />
        <span
          className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase font-display"
          style={{ color: PURPLE }}
        >
          What We Do
        </span>
        <motion.div
          className="h-px w-8 origin-left"
          style={{ background: `linear-gradient(90deg, ${PURPLE}, transparent)` }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        />
      </motion.div>

      {/* Main title */}
      <motion.h2
        className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-extrabold font-display leading-[1.1] tracking-tight text-balance mx-auto max-w-3xl"
        style={{ color: INK }}
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ delay: 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        Services Built for{" "}
        <span
          style={{
            backgroundImage: `linear-gradient(135deg, ${PURPLE}, ${PINK}, ${BLUE})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Enterprise Scale
        </span>
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
        style={{ color: SLATE }}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        End-to-end technology services from strategy to execution. We partner with forward-thinking enterprises to deliver transformative outcomes.
      </motion.p>

      {/* Decorative line below */}
      <motion.div
        className="mt-8 mx-auto h-[1px] w-16 rounded-full"
        style={{ background: `linear-gradient(90deg, ${PURPLE}60, ${PINK}60, ${BLUE}60)` }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.5, duration: 1 }}
      />
    </div>
  )
}

/* ─────────── BOTTOM CTA ─────────── */
function BottomCTA() {
  const ctaRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ctaRef, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ctaRef}
      className="relative z-10 mt-16 sm:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.a
        href="/contact"
        whileHover={{ y: -2, boxShadow: `0 24px 60px -12px ${PURPLE}44` }}
        whileTap={{ scale: 0.97 }}
        className="group relative inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold font-display overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${PURPLE}, #6D28D9)`,
          color: "#fff",
          boxShadow: `0 12px 40px -8px ${PURPLE}40`,
        }}
      >
        {/* Shimmer */}
        <motion.span
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
        />
        <span className="relative z-10">Start Your Transformation</span>
        <motion.span
          className="relative z-10 ml-2 inline-block"
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {"\u2192"}
        </motion.span>
      </motion.a>

      <motion.a
        href="/services"
        whileHover={{ x: 3 }}
        className="inline-flex items-center gap-2 text-sm font-semibold font-display transition-colors"
        style={{ color: INK }}
      >
        View all services
        <span style={{ color: PURPLE }}>{"\u2192"}</span>
      </motion.a>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════
   MAIN EXPORT: BusinessHeroSection
   ═══════════════════════════════════════════ */
export default function SectionPage() {
  const [activeService, setActiveService] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  /* Auto-cycle when not interacted */
  const [userInteracted, setUserInteracted] = useState(false)
  useEffect(() => {
    if (userInteracted) return
    const iv = setInterval(() => {
      setActiveService((p) => (p + 1) % services.length)
    }, 5000)
    return () => clearInterval(iv)
  }, [userInteracted])

  const handleActivate = useCallback(
    (idx: number) => {
      setActiveService(idx)
      setUserInteracted(true)
    },
    []
  )

  /* Scroll-linked parallax */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"])
  const smoothBgY = useSpring(bgY, { stiffness: 40, damping: 20 })

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32"
      style={{ background: "#FAFAFE" }}
    >
      {/* ═══ BACKGROUND ═══ */}
      <motion.div aria-hidden className="absolute inset-0 pointer-events-none" style={{ y: smoothBgY }}>
        {/* Mesh gradients */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 15% 25%, ${PURPLE}0A 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 85% 20%, ${PINK}08 0%, transparent 50%),
              radial-gradient(ellipse 50% 40% at 50% 80%, ${BLUE}06 0%, transparent 50%)
            `,
          }}
        />

        {/* Subtle dot grid */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.25,
            backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Floating particles */}
        <Particle color={`${PURPLE}14`} size={180} x="8%" y="12%" dur={20} />
        <Particle color={`${PINK}10`} size={220} x="75%" y="8%" dur={24} />
        <Particle color={`${BLUE}0C`} size={160} x="55%" y="65%" dur={18} />
        <Particle color={`${PURPLE}08`} size={120} x="90%" y="55%" dur={16} />
        <Particle color={`${PINK}0A`} size={100} x="20%" y="80%" dur={22} />

        {/* Horizontal light sweep */}
        <motion.div
          className="absolute top-[40%] left-0 w-full h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${PURPLE}14 25%, ${PINK}0C 50%, ${BLUE}14 75%, transparent)`,
          }}
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Vertical accent line */}
        <motion.div
          className="absolute left-[50%] top-0 bottom-0 w-px hidden lg:block"
          style={{ background: `linear-gradient(180deg, transparent, ${PURPLE}08 30%, ${PURPLE}08 70%, transparent)` }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>

      {/* ═══ CONTENT ═══ */}
      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeader />

        {/* Service rows */}
        <div className="space-y-4 sm:space-y-5">
          {services.map((service, i) => (
            <ServiceRow
              key={service.id}
              service={service}
              index={i}
              isActive={activeService === i}
              onActivate={() => handleActivate(i)}
            />
          ))}
        </div>

        {/* Trust strip */}
        <TrustStrip />

        <BottomCTA />
      </div>
    </section>
  )
}

/* ─────────── TRUST METRICS STRIP ─────────── */
function TrustStrip() {
  const stripRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(stripRef, { once: true, margin: "-40px" })

  const metrics = [
    { value: "200+", label: "Enterprise Clients" },
    { value: "98%", label: "Client Retention" },
    { value: "15+", label: "Years in Market" },
    { value: "500+", label: "Projects Delivered" },
  ]

  return (
    <motion.div
      ref={stripRef}
      className="relative z-10 mt-14 sm:mt-16 rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.5)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "0 4px 24px -8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.8)",
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            className={`flex flex-col items-center justify-center py-5 sm:py-6 px-4 text-center ${
              i < metrics.length - 1 ? "border-r border-r-[rgba(0,0,0,0.04)]" : ""
            } ${i < 2 ? "border-b border-b-[rgba(0,0,0,0.04)] lg:border-b-0" : ""} ${
              i === 1 ? "border-r-0 lg:border-r lg:border-r-[rgba(0,0,0,0.04)]" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.6 }}
          >
            <motion.span
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display"
              style={{
                backgroundImage: `linear-gradient(135deg, ${PURPLE}, ${PINK})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 300, damping: 20 }}
            >
              {m.value}
            </motion.span>
            <span className="text-[11px] sm:text-xs font-medium mt-1" style={{ color: SLATE }}>
              {m.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
