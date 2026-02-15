
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Heart,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { useRef, useState,type MouseEvent } from "react";

interface Result {
  label: string;
  value: string;
}

interface FeaturedCase {
  title: string;
  client: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  results: Result[];
  color: string;
  icon: React.ReactNode;
}


interface Metric {
  label: string;
  value: string;
}

interface CaseItem {
  title: string;
  client: string;
  industry: string;
  description: string;
  metrics: Metric[];
  color: string;
  featured?: boolean;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  color: string;
}

const CaseStudy: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      <CaseStudyHero />
      <FeaturedCaseStudies />
      <CaseStudiesGrid />
      <CaseStudyCTA />
    </div>
  );
};

// =======================
// Hero Section
// =======================
const CaseStudyHero: React.FC = () => {
  return (
    <section className="relative flex flex-col-reverse lg:flex-row items-start lg:items-center min-h-[84vh] px-6 lg:px-32 gap-6 lg:gap-12">
      {/* Left */}
      <div className="flex-1 z-20 space-y-6 pointer-events-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
          Redefining the{" "}
          <span className="italic bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
            Career Path
          </span>{" "}
          <br />
          through Neural UX.
        </h1>
        <p className="max-w-md text-gray-600 text-base lg:text-lg leading-relaxed">
          An in-depth analysis of how we leveraged fluid motion and predictive
          interfaces to increase candidate engagement by 42% for Global Tech
          Hubs.
        </p>
        <button className="px-6 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-indigo-500 transition-all">
          View Full Metrics
        </button>
      </div>

      {/* Right */}
      <div className="relative flex-1 w-full h-80 lg:h-[600px] pointer-events-none">
        <PremiumGrid />
      </div>
    </section>
  );
};

// =======================
// Premium Grid Component
// =======================
const PremiumGrid: React.FC = () => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const shootWave = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const colors = ["#6366f1", "#3b82f6", "#a855f7"];
    const newRipple: Ripple = {
      id: Date.now(),
      x,
      y,
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 2000);
  };

  return (
    <div
      className="absolute inset-0 w-full h-full cursor-crosshair overflow-hidden"
      onClick={shootWave}
    >
      {/* Grid Floor */}
      <div className="absolute inset-0 w-[200%] h-[200%] -top-1/2 -left-1/2 bg-[repeating-linear-gradient(to_right,rgba(99,101,241,0.26)_1px,transparent_1px),repeating-linear-gradient(to_bottom,rgba(99,236,241,0.23)_1px,transparent_1px)] bg-[length:60px_60px] rotate-[65deg] animate-[gridMove_15s_linear_infinite] mask-[radial-gradient(ellipse_at_center,black,transparent_80%)]"></div>

      {/* Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full pointer-events-none animate-ripple"
          style={{
            left: r.x,
            top: r.y,
            border: `2px solid ${r.color}`,
          }}
        />
      ))}

      {/* Data Nodes */}
      <div className="absolute w-full h-full">
        <div className="absolute top-[30%] left-[20%] px-7 py-2 text-[0.75rem] font-semibold bg-white/20 backdrop-blur-md rounded-md text-white animate-float">
          GROWTH
        </div>
        <div className="absolute top-[60%] left-[55%] px-7 py-2 text-[0.75rem] font-semibold bg-white/20 backdrop-blur-md rounded-md text-white animate-float delay-200">
          RETENTION
        </div>
        <div className="absolute top-[25%] left-[70%] px-7 py-2 text-[0.75rem] font-semibold bg-white/20 backdrop-blur-md rounded-md text-white animate-float delay-400">
          INNOVATION
        </div>
      </div>

      {/* Flowing Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <path
          className="stroke-indigo-500 stroke-[1.5] opacity-40 animate-flow"
          fill="none"
          d="M-50,300 Q200,100 400,300 T850,200"
        />
        <path
          className="stroke-blue-500 stroke-[1.5] opacity-40 animate-flow animate-duration-[12s]"
          fill="none"
          d="M-50,200 Q300,400 500,200 T850,300"
        />
      </svg>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(248,250,252,0.8)_100%)] pointer-events-none"></div>
    </div>
  );
};

// =======================
// Featured Cases
// =======================
const FeaturedCaseStudies: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredCases: FeaturedCase[] = [
    {
      title: "E-Commerce Revolution",
      client: "ShopEase India",
      industry: "E-Commerce",
      description:
        "Transformed a traditional retail business into a thriving online marketplace with 300% revenue growth.",
      challenge: "Limited online presence and outdated technology stack",
      solution:
        "Built a modern, scalable e-commerce platform with AI-powered recommendations",
      results: [
        { label: "Revenue Growth", value: "300%" },
        { label: "User Engagement", value: "250%" },
        { label: "Conversion Rate", value: "180%" },
      ],
      color: "#6366f1",
      icon: <ShoppingCart />,
    },
    {
      title: "Healthcare Digital Transformation",
      client: "MediCare Plus",
      industry: "Healthcare",
      description:
        "Revolutionized patient care with a comprehensive digital health platform.",
      challenge: "Fragmented patient data and inefficient appointment systems",
      solution:
        "Developed an integrated patient management system with telemedicine capabilities",
      results: [
        { label: "Efficiency Gain", value: "180%" },
        { label: "Patient Satisfaction", value: "95%" },
        { label: "Cost Reduction", value: "40%" },
      ],
      color: "#ec4899",
      icon: <Heart />,
    },
    {
      title: "EdTech Platform Launch",
      client: "LearnHub Academy",
      industry: "Education",
      description:
        "Created an innovative online learning platform serving 50,000+ students.",
      challenge: "Need for engaging, scalable online education solution",
      solution:
        "Built interactive learning platform with live classes and AI-driven personalization",
      results: [
        { label: "Student Enrollment", value: "50K+" },
        { label: "Course Completion", value: "85%" },
        { label: "User Retention", value: "92%" },
      ],
      color: "#10b981",
      icon: <GraduationCap />,
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-32" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold mb-4">
          <Sparkles size={14} />
          Featured Projects
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
          Our Best Work
        </h2>
        <p className="text-gray-600 text-base sm:text-lg">
          Dive deep into our most impactful projects and see how we drive results
        </p>
      </motion.div>

      <div className="grid gap-10 max-w-6xl mx-auto md:grid-cols-2 lg:grid-cols-3">
        {featuredCases.map((caseStudy, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            whileHover={{ y: -10 }}
            className="relative bg-white border rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
            style={{ borderColor: caseStudy.color }}
          >
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style={{ backgroundColor: `${caseStudy.color}20` }}
            >
              {caseStudy.icon}
            </div>

            <div className="text-sm font-semibold text-gray-500 mb-2">
              {caseStudy.industry}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {caseStudy.title}
            </h3>
            <p className="text-indigo-600 font-semibold mb-4">{caseStudy.client}</p>
            <p className="text-gray-600 mb-6">{caseStudy.description}</p>

            <div className="grid gap-4 mb-6">
              <div>
                <div className="text-xs font-bold uppercase text-gray-900 mb-1">
                  Challenge
                </div>
                <p className="text-gray-600 text-sm">{caseStudy.challenge}</p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-gray-900 mb-1">
                  Solution
                </div>
                <p className="text-gray-600 text-sm">{caseStudy.solution}</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-xs font-bold uppercase text-gray-900 mb-2">
                Results
              </div>
              <div className="grid grid-cols-3 gap-2">
                {caseStudy.results.map((result, i) => (
                  <div key={i} className="text-center">
                    <div className="text-xl font-extrabold" style={{ color: caseStudy.color }}>
                      {result.value}
                    </div>
                    <div className="text-xs text-gray-500">{result.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-500 transition">
              <span>View Full Case Study</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// =======================
// Case Studies Grid with Filter
// =======================

const CaseStudiesGrid: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  const allCases: CaseItem[] = [
    {
      title: "FinTech Platform Scaling",
      client: "PaySecure",
      industry: "Finance",
      description:
        "Scaled a payment platform to handle 1M+ daily transactions with 99.99% uptime.",
      metrics: [
        { label: "Transactions/Day", value: "1M+" },
        { label: "Uptime", value: "99.99%" },
        { label: "New Users", value: "50K+" },
      ],
      color: "#10b981",
      featured: true,
    },
    {
      title: "Retail Digital Transformation",
      client: "FashionHub",
      industry: "E-Commerce",
      description:
        "Modernized retail operations with omnichannel commerce solution.",
      metrics: [
        { label: "Sales Growth", value: "220%" },
        { label: "Customer Reach", value: "500K+" },
        { label: "Repeat Orders", value: "85%" },
      ],
      color: "#6366f1",
    },
    {
      title: "Manufacturing Automation",
      client: "TechManufacture",
      industry: "Technology",
      description:
        "Implemented IoT-based automation reducing production costs by 35%.",
      metrics: [
        { label: "Cost Reduction", value: "35%" },
        { label: "Efficiency", value: "160%" },
        { label: "Downtime", value: "12h/mo" },
      ],
      color: "#a855f7",
    },
    {
      title: "Education Platform Growth",
      client: "SkillUp Academy",
      industry: "Education",
      description:
        "Built scalable LMS serving 100K+ students across 15 countries.",
      metrics: [
        { label: "Students", value: "100K+" },
        { label: "Countries", value: "15" },
        { label: "Completion Rate", value: "92%" },
      ],
      color: "#f59e0b",
      featured: true,
    },
    {
      title: "Healthcare Digital Experience",
      client: "MediCare Plus",
      industry: "Healthcare",
      description:
        "Redesigned patient experience with AI-driven appointment and telehealth solutions.",
      metrics: [
        { label: "Satisfaction", value: "95%" },
        { label: "Appointments/Month", value: "30K+" },
        { label: "Response Time", value: "5 min" },
      ],
      color: "#ef4444",
    },
    {
      title: "SaaS Growth Strategy",
      client: "CloudBoost",
      industry: "Technology",
      description:
        "Implemented growth strategy with automated onboarding and analytics dashboards.",
      metrics: [
        { label: "User Retention", value: "88%" },
        { label: "Revenue Growth", value: "180%" },
        { label: "Active Users", value: "75K+" },
      ],
      color: "#3b82f6",
    },
  ];

  const industries = [
    "All",
    "E-Commerce",
    "Healthcare",
    "Finance",
    "Education",
    "Technology",
  ];

  const filteredCases =
    selectedIndustry === "All"
      ? allCases
      : allCases.filter((c) => c.industry === selectedIndustry);

  return (
    <section className="py-24 px-6 lg:px-32" ref={ref}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold mb-3">
          <Building2 size={16} />
          All Projects
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-2">
          Explore Our Premium Case Studies
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
          A showcase of how we help companies scale, innovate, and transform
          their business with cutting-edge solutions.
        </p>
      </motion.div>

      {/* Industry Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {industries.map((industry) => (
          <button
            key={industry}
            onClick={() => setSelectedIndustry(industry)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition ${
              selectedIndustry === industry
                ? "bg-indigo-600 text-white border-indigo-600 shadow-lg"
                : "bg-gray-50 text-gray-600 border-gray-200 hover:border-indigo-500 hover:text-indigo-600"
            }`}
          >
            {industry}
          </button>
        ))}
      </div>

      {/* Cases Grid */}
      <div className="grid gap-8 max-w-6xl mx-auto sm:grid-cols-2 lg:grid-cols-3">
        {filteredCases.map((caseItem, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            whileHover={{ y: -12, scale: 1.05 }}
            className="relative bg-gradient-to-tr from-white/80 to-white/60 backdrop-blur-md border border-gray-200 rounded-2xl p-6 cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl transition-transform duration-500"
          >
            {/* Featured Ribbon */}
            {caseItem.featured && (
              <div className="absolute top-4 right-4 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
                Featured
              </div>
            )}

            {/* Header */}
            <div className="mb-3">
              <div className="text-xs font-semibold text-gray-500 mb-1">
                {caseItem.industry}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-0.5">
                {caseItem.title}
              </h3>
              <p className="text-indigo-600 font-semibold text-sm">
                {caseItem.client}
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {caseItem.description}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {caseItem.metrics.map((metric, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className="bg-white/40 backdrop-blur-sm p-2 rounded-lg text-center flex flex-col items-center justify-center"
                >
                  <span
                    className="text-base font-extrabold"
                    style={{ color: caseItem.color }}
                  >
                    {metric.value}
                  </span>
                  <span className="text-xs text-gray-500">{metric.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Completed Indicator */}
            <div className="flex items-center gap-2 text-green-500 font-semibold text-sm mb-3">
              <CheckCircle2 size={14} />
              Completed
            </div>


            {/* Floating Background Glow */}
            <span className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-200/30 rounded-full blur-3xl animate-pulse" />
            <span className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-200/30 rounded-full blur-3xl animate-pulse delay-200" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
// =======================
// CTA Section
// =======================
const CaseStudyCTA: React.FC = () => {
  return (
    <section className="py-24 px-6 lg:px-32 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-3xl mx-6 lg:mx-32 my-16 text-center">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
        Ready to Elevate Your Project?
      </h2>
      <p className="text-gray-100 mb-8 max-w-2xl mx-auto text-lg">
        Let’s craft an experience that drives growth, retention, and innovation
        together.
      </p>
      <button className="px-8 py-4 rounded-xl font-semibold bg-white text-indigo-600 hover:bg-gray-100 transition">
        Get in Touch
      </button>
    </section>
  );
};

export default CaseStudy;
