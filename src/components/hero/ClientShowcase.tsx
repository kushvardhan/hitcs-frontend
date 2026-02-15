import React, { useRef, useState, useMemo } from 'react';
import { motion, useSpring, useMotionValue, useAnimationFrame, useTransform } from 'framer-motion';

const CLIENTS = [
  { id: 1, logo: "/clients/fjcci.png", name: "FJCCI" },
  { id: 2, logo: "/clients/Group-728.png", name: "Group 728" },
  { id: 3, logo: "/clients/Group-730.png", name: "Group 730" },
  { id: 4, logo: "/clients/jbb.png", name: "JBB Enterprises" },
  { id: 5, logo: "/clients/jci.png", name: "JCI Corp" },
  { id: 6, logo: "/clients/jsmc.jpg", name: "JSMC Solutions" },
  { id: 7, logo: "/clients/nursing.png", name: "Nursing Council" },
  { id: 8, logo: "/clients/samitlal.png", name: "Samit Lal Group" },
  { id: 9, logo: "/clients/sjha.png", name: "SJHA Ltd." },
  { id: 10, logo: "/clients/skill.png", name: "Skill Builders" },
];

const BackgroundElements = () => {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
      <svg viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-40">
        {/* Wave 1: Right to Left */}
        <motion.path
          animate={{
            d: [
              "M0 200 C 300 100, 500 500, 800 300 C 1100 100, 1300 400, 1500 550",
              "M0 250 C 400 350, 600 100, 900 400 C 1200 200, 1400 500, 1500 600",
              "M0 200 C 300 100, 500 500, 800 300 C 1100 100, 1300 400, 1500 550"
            ]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          stroke="url(#waveGrad1)"
          strokeWidth="4"
        />
        {/* Wave 2: Left to Right */}
        <motion.path
          animate={{
            d: [
              "M-100 400 C 200 600, 500 200, 800 500 C 1100 300, 1400 700, 1600 550",
              "M-100 450 C 300 200, 600 700, 900 300 C 1200 600, 1500 200, 1600 500",
              "M-100 400 C 200 600, 500 200, 800 500 C 1100 300, 1400 700, 1600 550"
            ]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          stroke="url(#waveGrad2)"
          strokeWidth="4"
        />
        
        <defs>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.circle
            key={i}
            r={Math.random() * 3 + 1}
            fill="#fff"
            initial={{ opacity: 0.1, x: Math.random() * 1440, y: Math.random() * 800 }}
            animate={{ 
              y: [null, Math.random() * -100, Math.random() * 100],
              opacity: [0.2, 0.5, 0.2] 
            }}
            transition={{ 
              duration: Math.random() * 10 + 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
        ))}
      </svg>
    </div>
  );
};

const ClientShowcase = () => {


    const containerRef = useRef(null);
  const x = useMotionValue(0);
  
  // High damping + Low mass = smooth stop without sliding forever
  const springX = useSpring(x, { damping: 60, stiffness: 300, mass: 1 });

  // Calculate total width of one set of items (10 items * (220px + 32px gap) = 2520px)
  // Adjust this based on your actual rendered card width
  const contentWidth = 2520; 

  // Infinite wrapping: transforms the infinite X into a loop within the content width
  const wrappedX = useTransform(springX, (value) => {
    const wrapped = ((value % contentWidth) - contentWidth) % contentWidth;
    return wrapped;
  });

  useAnimationFrame((t, delta) => {
    // Delta-based movement ensures speed is consistent regardless of monitor refresh rate (60Hz vs 144Hz)
    const moveBy = (delta * 0.05); 
    x.set(x.get() - moveBy);
  });

  // Duplicate only once for the loop logic to work with the wrap function
  const list = useMemo(() => [...CLIENTS, ...CLIENTS], []);

  // Huge travelling wave paths
  const path1 = "M-200,200 C200,-150 600,550 1000,200 C1400,-150 1800,550 2200,200";
  const path2 = "M-200,100 C400,600 800,-200 1200,300 C1600,700 2000,-100 2400,200";

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-white/50 to-white/10">
      
      {/* Background Waves */}
    <div className="absolute inset-0 -z-10 pointer-events-none">
          <svg viewBox="0 0 1400 400" preserveAspectRatio="none" fill="none">
           {/* Moving Wave 1 */}
           <motion.path 
            d={path1} stroke="url(#grad1)" strokeWidth="3" opacity="0.3"
            animate={{ x: [0, -400, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
<motion.circle
  r="5"
  fill="#6366f1"
  filter="url(#glow)"
  animate={{ opacity: [0.6, 1, 0.6] }}
  transition={{ duration: 2, repeat: Infinity }}
>
            <animateMotion dur="6s" repeatCount="indefinite" path={path1} />
          </motion.circle>

          {/* Moving Wave 2 */}
          <motion.path 
            d={path2} stroke="url(#grad2)" strokeWidth="3" opacity="0.3"
            animate={{ x: [-200, 200, -200] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle r="5" fill="#a855f7">
            <animateMotion dur="10s" repeatCount="indefinite" path={path2} keyPoints="1;0" keyTimes="0;1" />
          </motion.circle>

          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

        {/* Foreground Content */}
    <div className="relative z-10">
      {/* Label */}
      <h2 className="relative z-10 text-center text-3xl md:text-4xl font-bold text-slate-900 mb-12">
        Trusted by 60+ Global Enterprises
      </h2>

      {/* Marquee Container */}
      <div className="relative z-10 w-full overflow-hidden">
        {/* Optional Gradient Overlays */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/80 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white/80 to-transparent pointer-events-none" />

        {/* Draggable Marquee */}
        <motion.div
          className="flex gap-8 px-4"
          drag="x"
          dragConstraints={{ left: -10000, right: 10000 }}
          dragElastic={0.2}
          onDrag={(e, info) => x.set(x.get() + info.delta.x)}
          style={{ x: wrappedX }}
        >
          {list.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="flex-none w-60 h-20 flex items-center justify-center bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 cursor-grab hover:scale-105 transition-transform duration-300"
            >
              <img
                src={client.logo}
                alt={client.name}
                draggable={false}
                className="max-h-16 object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
      </div>

    </section>
  );
};

export default ClientShowcase;
