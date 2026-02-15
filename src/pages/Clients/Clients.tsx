import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useAnimationFrame,
  MotionValue,
  useMotionValue,
} from "framer-motion";
import { ArrowUpRight, Zap, Globe, ShieldCheck, Cpu } from "lucide-react";

/* =========================================================
   UTILITIES
========================================================= */

const wrap = (min: number, max: number, v: number): number => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

/* =========================================================
   GRAIN OVERLAY
========================================================= */

const GrainOverlay: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 z-[99] opacity-[0.05] mix-blend-multiply">
    <svg className="h-full w-full">
      <filter id="noiseFilter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.6"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  </div>
);

/* =========================================================
   HERO
========================================================= */

const Hero: React.FC = () => {
  const container = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -400]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);

  return (
    <section
      ref={container}
      className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{ y: y1, rotate }}
          className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-purple-600/20 to-blue-600/10 blur-[120px]"
        />
        <motion.div
          style={{ y: y2, rotate }}
          className="absolute bottom-[-10%] right-[-5%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-bl from-pink-600/10 to-indigo-600/20 blur-[120px]"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-white leading-none">
          CRAFTING <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400">
            DIGITAL EMPIRES
          </span>
        </h1>

        <p className="mt-8 text-gray-400 text-lg md:text-2xl max-w-2xl font-light">
          We merge deep-tech engineering with avant-garde aesthetics to build{" "}
          <span className="text-white font-medium">
            category-defining
          </span>{" "}
          digital experiences.
        </p>

        <button className="mt-12 group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
          <span className="relative z-10 flex items-center gap-2">
            Start a Project <ArrowUpRight size={20} />
          </span>
        </button>
      </div>
    </section>
  );
};

/* =========================================================
   WORK SECTION
========================================================= */

interface Project {
  title: string;
  cat: string;
  color: string;
  img: string;
}

const projects: Project[] = [
  {
    title: "Jharkhand Culture",
    cat: "Gov Portal",
    color: "#6366f1",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Sajha Ecosystem",
    cat: "Community",
    color: "#a855f7",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Medical Council",
    cat: "Healthcare",
    color: "#ec4899",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Royal Ranchi",
    cat: "Hospitality",
    color: "#14b8a6",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
  },
];

interface ProjectCardProps {
  project: Project;
  i: number;
  progress: MotionValue<number>;
  range: [number, number];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  progress,
  range,
}) => {
  const scale = useTransform(progress, range, [1, 0.8]);
  const opacity = useTransform(progress, range, [1, 0.6]);

  return (
    <div className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          scale,
          opacity,
          backgroundColor: project.color,
        }}
        className="relative w-[90vw] md:w-[70vw] h-[60vh] md:h-[70vh] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20 origin-top"
      >
        <img
          src={project.img}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 p-8 md:p-16 flex flex-col h-full justify-between text-white">
          <div className="flex justify-between items-start">
            <h2 className="text-4xl md:text-7xl font-black">
              {project.title}
            </h2>
            <ArrowUpRight size={32} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest font-bold mb-2 opacity-70">
              {project.cat}
            </p>
            <p className="text-lg md:text-2xl max-w-md">
              Revolutionizing digital infrastructure for {project.title}.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Work: React.FC = () => {
  const container = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={container} className="relative bg-white pb-[10vh]">
      {projects.map((project, i) => (
        <ProjectCard
          key={project.title}
          i={i}
          project={project}
          progress={scrollYProgress}
          range={[i * 0.25, 1]}
        />
      ))}
    </section>
  );
};

/* =========================================================
   MARQUEE
========================================================= */

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
}

interface MarqueeProps {
  items: Testimonial[];
  baseVelocity: number;
}

/* =========================
   DATA
========================= */

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "The engineering precision is unmatched. Our conversion rate tripled.",
    author: "Alex Rivers",
    role: "CEO @ Linear",
  },
  {
    id: 2,
    quote: "They didn't just build a site; they built a digital ecosystem.",
    author: "Sarah Chen",
    role: "Product @ Vercel",
  },
  {
    id: 3,
    quote: "Clean code, faster delivery, and incredible design sense.",
    author: "Marcus Thorne",
    role: "CTO @ Stripe",
  },
  {
    id: 4,
    quote: "Absolute game changers for our roadmap.",
    author: "Elena Rossi",
    role: "Design Lead @ Airbnb",
  },
  {
    id: 5,
    quote: "The most seamless partnership we've ever had.",
    author: "Jordan Wu",
    role: "Founder @ Sajha",
  },
];

/* =========================
   PREMIUM GLASS CARD
========================= */

const TestimonialCard = ({ item }: { item: Testimonial }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 280, damping: 22 }}
    className="flex-shrink-0
               w-[240px] md:w-[300px]
               h-[240px]
               mx-6 p-8
               rounded-3xl
               bg-white/60 backdrop-blur-2xl
               border border-purple-200/70
               hover:border-purple-400/60
               shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08)]
               hover:shadow-[0_30px_80px_-15px_rgba(99,102,241,0.18)]
               transition-all duration-300
               flex flex-col justify-between"
  >
    <p className="text-slate-700 text-[14px] md:text-[15px] font-medium leading-relaxed">
      “{item.quote}”
    </p>

    <div className="flex items-center gap-3">
      <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-indigo-100 to-blue-100 border border-white flex items-center justify-center text-xs font-bold text-indigo-600 shadow-sm">
        {item.author.charAt(0)}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-slate-900">
          {item.author}
        </h4>
        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
          {item.role}
        </p>
      </div>
    </div>
  </motion.div>
);

/* =========================
   INFINITE MARQUEE ROW
========================= */

const MarqueeRow = ({ items, baseVelocity }: MarqueeProps) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 120,
  });

  const velocityFactor = useTransform(
    smoothVelocity,
    [-1000, 0, 1000],
    [-1.5, 0, 1.5],
    { clamp: false }
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useTransform(baseX, (v) => `${v}px`);

  useAnimationFrame((_, delta) => {
    if (isHovered) return;

    const moveBy = baseVelocity * (delta / 1000);

    const scrollBoost = moveBy * velocityFactor.get() * 0.15;

    baseX.set(baseX.get() + moveBy + scrollBoost);

    const width = containerRef.current?.scrollWidth ?? 0;

    if (width > 0) {
      if (baseX.get() <= -width / 2) {
        baseX.set(0);
      }
      if (baseX.get() >= 0) {
        baseX.set(-width / 2);
      }
    }
  });

  return (
    <div
      className="relative overflow-hidden py-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        ref={containerRef}
        style={{ x }}
        className="flex w-max"
      >
        {[...items, ...items].map((item, index) => (
          <TestimonialCard key={`${item.id}-${index}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
};

/* =========================
   MAIN TESTIMONIAL SECTION
========================= */

const TestimonialSection = () => {
  return (
    <section className="relative bg-white w-full py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-10 w-72 h-72 bg-purple-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-blue-100 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 space-y-10">
        <div className="px-6 text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-900">
            TRUSTED BY THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              BEST IN CLASS.
            </span>
          </h2>
        </div>

        <div className="relative w-full [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
          <MarqueeRow items={TESTIMONIALS} baseVelocity={-20} />
          <MarqueeRow items={[...TESTIMONIALS].reverse()} baseVelocity={20} />
        </div>
      </div>
    </section>
  );
};



/* =========================================================
   MAIN PAGE
========================================================= */

const ClientsPage: React.FC = () => {
  return (
    <main className="bg-[#050505] antialiased selection:bg-purple-500 selection:text-white">
      <GrainOverlay />
      <Hero />

      <div className="bg-white rounded-t-[3rem] -mt-10 relative z-20">
        <Work />

        <section className="bg-black text-white py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Clients WorldWide", val: "150+", icon: Globe },
              { label: "Uptime Guaranteed", val: "99.9%", icon: ShieldCheck },
              { label: "Projects Delivered", val: "400+", icon: Zap },
              { label: "Engineering Power", val: "24/7", icon: Cpu },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center"
              >
                <stat.icon
                  className="text-purple-500 mb-4"
                  size={32}
                />
                <h4 className="text-4xl md:text-6xl font-black mb-2">
                  {stat.val}
                </h4>
                <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <TestimonialSection />

        <section className="bg-white py-40 px-6 text-center">
          <h2 className="text-5xl md:text-[8vw] font-black tracking-tighter leading-none mb-10">
            READY TO <br /> LEVEL UP?
          </h2>
          <button className="px-12 py-6 bg-black text-white rounded-full text-xl font-bold hover:scale-110 transition-transform">
            Let's Talk Business
          </button>
        </section>
      </div>
    </main>
  );
};

export default ClientsPage;
