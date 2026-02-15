import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139, 92, 246, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating glass shapes */}
      <motion.div
        className="pointer-events-none absolute left-[10%] top-[15%] h-32 w-32 rounded-3xl border border-white/40 bg-white/20 backdrop-blur-xl"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 8, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-[12%] top-[25%] h-24 w-24 rounded-full border border-white/30 bg-gradient-to-br from-[hsl(262,83%,58%)]/10 to-[hsl(220,80%,56%)]/10 backdrop-blur-xl"
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-[20%] left-[20%] h-20 w-20 rounded-2xl border border-white/20 bg-gradient-to-tr from-[hsl(330,80%,60%)]/10 to-transparent backdrop-blur-xl"
        animate={{
          y: [0, -20, 0],
          rotate: [0, -12, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-[30%] right-[18%] h-16 w-40 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl"
        animate={{
          y: [0, 15, 0],
          x: [0, 8, 0],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ y: yText, opacity, scale }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-[hsl(262,83%,58%)]/15 bg-white/60 px-5 py-2 backdrop-blur-xl"
        >
          <span className="h-2 w-2 rounded-full bg-[hsl(262,83%,58%)] animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/70">
            About NovaTech Solutions
          </span>
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl"
          >
            We Supercharge
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
          >
            <span className="bg-gradient-to-r from-[hsl(262,83%,58%)] via-[hsl(220,80%,56%)] to-[hsl(330,80%,60%)] bg-clip-text text-transparent">
              Digital Progress
            </span>
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          A global technology company delivering industry-leading capabilities
          centered around AI, Cloud, Engineering, and Digital Transformation
          services for enterprises that shape the future.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground/60">
            Scroll to explore
          </span>
          <motion.div
            className="h-12 w-[1px] bg-gradient-to-b from-[hsl(262,83%,58%)]/40 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
