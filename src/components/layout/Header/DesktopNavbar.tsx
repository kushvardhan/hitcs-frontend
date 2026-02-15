import { motion } from "framer-motion";
import {
  BarChart2,
  ChevronDown,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Lock,
  Phone,
  Server,
  Smartphone,
} from "lucide-react";
import { useEffect, useRef, useState, type JSX } from "react";
import Container from "../Container";

type Service = {
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  color: string;
  link: string;
};

const services: Service[] = [
  {
    label: "Cloud Hosting",
    icon: Cloud,
    color: "text-sky-500",
    link: "/services/",
  },
  {
    label: "Server Management",
    icon: Server,
    color: "text-purple-500",
    link: "/services/",
  },
  {
    label: "Cybersecurity",
    icon: Lock,
    color: "text-red-500",
    link: "/services/",
  },
  {
    label: "Mobile Apps",
    icon: Smartphone,
    color: "text-pink-500",
    link: "/services/",
  },
  {
    label: "Database Solutions",
    icon: Database,
    color: "text-amber-500",
    link: "/services/",
  },
  {
    label: "Analytics & BI",
    icon: BarChart2,
    color: "text-indigo-500",
    link: "/services/",
  },
  {
    label: "AI & Automation",
    icon: Cpu,
    color: "text-violet-500",
    link: "/services/",
  },
  {
    label: "Web Development",
    icon: Code,
    color: "text-emerald-500",
    link: "/services/",
  },
  {
    label: "Global Networking",
    icon: Globe,
    color: "text-blue-600",
    link: "/services/",
  },
];
export default function Navbar(): JSX.Element {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [servicesOpen, setServicesOpen] = useState<boolean>(false);

  const closeTimeout = useRef<number | null>(null);

  const openDropdown = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  };

  const closeDropdown = () => {
    closeTimeout.current = setTimeout(() => {
      setServicesOpen(false);
    }, 500); // ⭐ stays open for 1.5s
  };

  /* ================= Scroll Resize Logic ================= */

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= Render ================= */

  return (
    <header className="fixed top-7 left-0 right-0 z-50 flex justify-center">
      <Container>
        <motion.div
          animate={{
            width: scrolled ? "75%" : "100%",
            borderRadius: scrolled ? "999px" : "1rem",
            backdropFilter: scrolled ? "blur(24px)" : "blur(12px)",
            boxShadow: scrolled
              ? "0 20px 40px rgba(0,0,0,0.08)"
              : "0 6px 15px rgba(0,0,0,0.05)",
          }}
          transition={{
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="mx-auto   
            flex items-center justify-between
            bg-white/80
            border border-white/40
            backdrop-blur-md
            px-4 lg:px-8 py-3
          "
        >
          {/* ================= Logo ================= */}

          <div className="flex-shrink-0">
            <a href="/">
              <img
                src="/new_hitcsLogo.png"
                alt="HITCS"
                className={`w-auto transition-all duration-300 hover:scale-105 cursor-pointer ${scrolled ? "h-6 sm:h-7" : "h-7 sm:h-9 lg:h-11"}`}
              />
            </a>
          </div>

          {/* ================= Desktop Nav ================= */}

          <nav
            className={`hidden lg:flex items-center ${scrolled ? "gap-4 xl:gap-6" : "gap-6 xl:gap-8"} relative ${scrolled ? "text-xs" : "text-sm xl:text-base"} font-medium text-gray-800`}
          >
            <button className="hover:text-purple-600 transition hover:scale-105">
              <a href="/about">About</a>
            </button>

            {/* ===== Services Dropdown ===== */}

            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1.5 hover:text-purple-600 transition">
                <a href="/services">Services</a>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180 text-purple-600" : ""
                  }`}
                />
              </button>

              {/* Premium Dropdown */}

              <div
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
                className={`
      absolute top-full mt-6 left-1/2 -translate-x-1/2
      transition-all duration-500
      ${
        servicesOpen
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 -translate-y-6 scale-95 pointer-events-none"
      }
    `}
              >
                <div
                  className="
        relative w-[92vw] md:w-[52rem]
        bg-white/95
        backdrop-blur-3xl
        border border-white/60
        shadow-[0_40px_120px_rgba(0,0,0,0.15)]
        rounded-[2.5rem]
        p-6
      "
                >
                  {/* Subtle Gradient Glow */}
                  <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10 pointer-events-none" />

                  <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map(({ label, icon: Icon, color, link }) => (
                      <a
                        key={label}
                        href={link}
                        className="
              group flex items-center gap-4 p-4 rounded-2xl
              transition-all duration-300
              hover:bg-white
              hover:shadow-xl
              hover:-translate-y-1
            "
                      >
                        <div
                          className={`
                p-3 rounded-xl bg-white shadow-md
                ${color}
                group-hover:scale-110
                transition-all duration-300
              `}
                        >
                          <Icon size={22} />
                        </div>

                        <div>
                          <span className="font-semibold text-gray-900 group-hover:text-purple-700 transition">
                            {label}
                          </span>
                          <p className="text-[10px] uppercase tracking-widest text-purple-500/70">
                            Enterprise Solutions
                          </p>
                        </div>

                        {/* Premium Hover Shine */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 group-hover:w-3/4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button className="hover:text-purple-600 transition hover:scale-105">
              <a href="/clients">Client</a>
            </button>
            <button className="hover:text-purple-600 transition hover:scale-105">
              <a href="/careers">Careers</a>
            </button>
            <button className="hover:text-purple-600 transition hover:scale-105">
              <a href="/case-study">Case Study</a>
            </button>
          </nav>

          {/* ================= Right Button ================= */}

          <div className="hidden lg:flex">
            <button
              className={`
              bg-black text-white
              flex items-center gap-2 px-3 xl:px-4 py-2
              rounded-3xl font-semibold ${scrolled ? "text-xs" : "text-sm xl:text-base"}
              transition-all duration-300 hover:border hover:border-zinc-500 cursor-pointer
              hover:bg-white hover:text-black
              hover:scale-105 active:scale-95
            `}
            >
              <Phone size={14} /> Contact
            </button>
          </div>

          {/* ================= Mobile Menu ================= */}

          <button
            className="lg:hidden flex items-center p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="w-6 h-0.5 bg-gray-800 mb-1 block"></span>
            <span className="w-6 h-0.5 bg-gray-800 mb-1 block"></span>
            <span className="w-6 h-0.5 bg-gray-800 block"></span>
          </button>
        </motion.div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-black/10 overflow-hidden">
            <ul className="flex flex-col p-4 gap-3">
              <li>About us</li>
              <li>Services</li>
              <li>Clients</li>
              <li>Careers</li>
              <li>Case Study</li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}
