import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart2,
  ChevronUp,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Lock,
  Menu,
  MessageCircle,
  Phone,
  Server,
  Smartphone,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

// Types
interface SubItem {
  name: string;
  icon?: LucideIcon;
}

interface NavItem {
  label: string;
  icon: LucideIcon;
  content: SubItem[];
}

// Data
const items: NavItem[] = [
  {
    label: "Services",
    icon: Menu,
    content: [
      { name: "Cloud Hosting", icon: Cloud },
      { name: "Server Management", icon: Server },
      { name: "Cybersecurity", icon: Lock },
      { name: "Mobile Apps", icon: Smartphone },
      { name: "Database Solutions", icon: Database },
      { name: "Analytics & BI", icon: BarChart2 },
      { name: "AI & Automation", icon: Cpu },
      { name: "Web Development", icon: Code },
      { name: "Global Networking", icon: Globe },
    ],
  },
  {
    label: "About",
    icon: MessageCircle,
    content: [{ name: "FAQ" }, { name: "Support" }],
  },
  {
    label: "Careers",
    icon: UsersRound,
    content: [{ name: "Newsletter" }, { name: "Latest News" }],
  },
  {
    label: "Contact",
    icon: Phone,
    content: [{ name: "Email" }, { name: "Schedule Call" }],
  },
];

export default function MobileBottomNav() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const currentItem = openIndex !== null ? items[openIndex] : null;

  return (
    <>
      {/* Overlay */}
      {openIndex !== null && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-40 transition-opacity"
          onClick={() => setOpenIndex(null)}
        />
      )}

      <nav className="lg:hidden  fixed bottom-2 sm:bottom-4 left-0 right-0 px-2 sm:px-3 z-50">
        <div className="max-w-sm sm:max-w-md mx-auto bg-white/95 backdrop-blur-2xl border border-zinc-300/30 flex justify-around py-2 sm:py-3 rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
          {items.map(({ label, icon: Icon }, index) => {
            const isActive = openIndex === index;

            return (
              <div key={label} className="relative flex-1">
                <button
                  onClick={() => setOpenIndex(isActive ? null : index)}
                  className={`flex flex-col items-center gap-1 w-full transition-all duration-300 ${
                    isActive
                      ? "text-blue-700 scale-105"
                      : "text-slate-700 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className="font-bold"
                    size={18}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-tighter">
                    {label}
                  </span>
                </button>

                {/* Submenu Card */}
                <AnimatePresence>
                  {openIndex !== null && currentItem && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 20, scale: 0.95 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className={`
              fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2
              w-[85vw] sm:w-[90vw] max-w-[300px] sm:max-w-[320px] max-h-[50vh] sm:max-h-[60vh] overflow-hidden
              bg-white/20 backdrop-blur-3xl border border-white/30
              rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl p-2 sm:p-3 flex flex-col z-50
            `}
                    >
                      {/* Scrollable content */}
                      <div className="relative z-10 flex flex-col gap-1 sm:gap-2 overflow-y-auto max-h-[calc(50vh-0.5rem)] sm:max-h-[calc(60vh-1rem)] pr-1 sm:pr-2">
                        <div className="px-3 sm:px-4 py-1 sm:py-2 text-[10px] sm:text-[12px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 mb-1 sm:mb-2">
                          {currentItem.label}
                        </div>

                        {currentItem.content?.map((item) => (
                          <motion.button
                            key={item.name}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="
                    group flex items-center gap-3 sm:gap-4 w-full text-left px-2 sm:px-3 py-2 sm:py-3 rounded-xl sm:rounded-2xl 
                    bg-white/30 backdrop-blur-md hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 
                    transition-all duration-300 shadow-sm
                  "
                          >
                            <div className="p-1.5 sm:p-2 bg-white/50 rounded-lg sm:rounded-xl group-hover:bg-white/20 transition-all duration-300">
                              {item.icon ? (
                                <item.icon
                                  size={16}
                                  className="text-blue-600 group-hover:text-white"
                                />
                              ) : (
                                <ChevronUp
                                  size={16}
                                  className="text-slate-400 group-hover:text-white"
                                />
                              )}
                            </div>
                            <span className="text-slate-700 font-semibold text-xs sm:text-sm group-hover:text-white transition-colors duration-300">
                              {item.name}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Global Keyframes */}
      <style>{`
        @keyframes wave {
          0% { transform: translateX(-100%) skewX(-15deg); }
          50% { transform: translateX(100%) skewX(-15deg); }
          100% { transform: translateX(-100%) skewX(-15deg); }
        }
      `}</style>
    </>
  );
}
