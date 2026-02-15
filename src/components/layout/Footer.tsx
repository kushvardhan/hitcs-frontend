import React, { useState,useEffect } from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Youtube, Send, ArrowRight } from "lucide-react";


const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>?";

// ScrambleText component
const ScrambleText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const [display, setDisplay] = useState(text);

  const scramble = () => {
    let iterations = 0;
    const maxIterations = text.length * 5; // how long the effect lasts

    const interval = setInterval(() => {
      setDisplay((prev) =>
        prev
          .split("")
          .map((char, i) =>
            i < iterations ? text[i] : letters[Math.floor(Math.random() * letters.length)]
          )
          .join("")
      );

      iterations++;
      if (iterations > text.length) iterations = text.length;
      if (iterations * 5 > maxIterations) clearInterval(interval);
    }, 60); // speed of scrambling
  };

  return (
    <span
      className={`${className} cursor-pointer inline-block`}
      onMouseEnter={scramble}
    >
      {display}
    </span>
  );
};


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services : [
  "Software Solutions",
  "Web Design",
  "Software Development",
  "E-Commerce",
  "Social Media",
  "SEO & Branding",
  "Mobile Apps",
  "Domain & Hosting"
],    Support: ["FAQ", "Contact Us", "How It Works", "Service Guarantee"],
    Company: ["About Us", "Careers", "Blog", "Privacy Policy", "Terms"],
  };
  

  return (
    <footer className="relative w-full py-8 px-4 overflow-hidden bg-slate-50">
      {/* Soft Background Orbs for Glass Effect */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

      <div className="max-w-[100%] mx-auto relative">
        {/* Main Glass Card */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
    {/* Subtle Wave 1 */}
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        x: [0, 50, 0],
        y: [0, 30, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-1/4 -left-1/4 w-[70%] h-[70%] bg-gradient-to-br from-purple-200/40 to-transparent rounded-full blur-[120px]"
    />
    {/* Subtle Wave 2 */}
    <motion.div
      animate={{
        scale: [1, 1.3, 1],
        x: [0, -40, 0],
        y: [0, 50, 0],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/2 -right-1/4 w-[60%] h-[60%] bg-gradient-to-tr from-blue-200/30 to-purple-100/20 rounded-full blur-[100px]"
    />
    {/* High-Gloss Shine Streak */}
    <div className="absolute top-0 left-[-50%] w-[200%] h-full bg-[skew-x-12] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-30 transform -rotate-12" />
  </div>

  {/* Main Glass Card */}
  <div className="bg-white/40 backdrop-blur-3xl border border-white/60 rounded-[2.5rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.08)] overflow-hidden">
    
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 md:p-12 lg:p-16 relative">
      {/* Decorative Subtle Line for extra detail */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />

      {/* Brand & Newsletter Section */}
      <div className="lg:col-span-4 flex flex-col gap-8 justify-between">
        <div>
         <div className="flex-shrink-0">
  <img 
    src="/new_hitcsLogo.png" 
    alt="HITCS" 
    className="
      h-9 sm:h-11 lg:h-13 
      w-auto 
      transform transition-all duration-400 ease-in-out
      hover:scale-103 cursor-pointer
    " 
  />
</div>
  <p className="mt-6 text-slate-500 leading-relaxed max-w-sm font-display ">
    Delivering end-to-end software solutions and technology-driven business transformation for India's top organizations, empowering growth through innovation, efficiency, and global best practices.
  </p>
</div>


        <div className=" flex flex-col gap-4">
          <h4 className=" font-bold text-slate-800">Stay Updated</h4>
          <div className="w-[90%] relative group">
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-6 py-4 rounded-2xl bg-white/60 border border-zinc-300/60 focus:outline-none focus:ring-2 focus:ring-purple-500/30 backdrop-blur-md transition-all placeholder:text-slate-400"
            />
            <button className="absolute right-2 top-2 bottom-2 px-4 bg-slate-900 text-white rounded-xl hover:bg-purple-600 transition-colors flex items-center justify-center">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Links Sections */}
       <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="flex flex-col gap-5">
                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs opacity-60">{title}</h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-slate-500 hover:text-purple-600 transition-all">
                        <ScrambleText text={link} className="hover:translate-x-1 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
    </div>

    {/* App Stores & Socials Bar */}
    <div className="border-t border-white/40 bg-white/40 backdrop-blur-md p-8 flex flex-col md:flex-row justify-between items-center gap-8">
      {/* <div className="flex gap-4">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl">
          <div className="text-left leading-none">
            <p className="text-[10px] opacity-70">Download on</p>
            <p className="text-sm font-bold">App Store</p>
          </div>
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-3 bg-white/80 border border-white text-slate-900 px-5 py-3 rounded-2xl shadow-sm backdrop-blur-sm">
          <div className="text-left leading-none">
            <p className="text-[10px] text-slate-500">Get it on</p>
            <p className="text-sm font-bold">Google Play</p>
          </div>
        </motion.button>
      </div> */}

      <div className="flex gap-4">
        {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
          <motion.a
            key={idx}
            href="#"
            whileHover={{ y: -5, backgroundColor: '#8b5cf6', color: '#fff' }}
            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/60 border border-white/80 text-slate-600 shadow-sm transition-colors backdrop-blur-sm"
          >
            <Icon size={20} />
          </motion.a>
        ))}
      </div>
    </div>
  </div>
        {/* Bottom Contact Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 px-8 text-sm text-slate-500">
          <div className="space-y-2">
            <p className="font-bold text-slate-700 uppercase tracking-tight">Our Presence</p>
            <p className="flex items-center gap-2 hover:text-purple-600 transition-colors cursor-pointer">
              <ArrowRight size={14} /> Indigaga Interior • Dakia Babu • Right2Work • Subhsambandh
            </p>
          </div>
          <div className="md:text-right space-y-1">
            <p className="font-bold text-slate-700">Contact HQ</p>
            <p>Giridhar Plaza, Harmu Road, Ranchi, Jharkhand</p>
            <p className="text-purple-600 font-medium">+91 93081 99900 | info@hitcs.in</p>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-12 text-center text-slate-400 text-xs tracking-widest uppercase">
          © {currentYear} HITCS — Built for Excellence
        </div>
      </div>
    </footer>
  );
};

export default Footer;