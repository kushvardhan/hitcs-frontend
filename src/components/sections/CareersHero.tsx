import React, { useState, useRef } from "react";

const CareersHero: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();

    setMouse({
      x: (e.clientX - left) / width,
      y: (e.clientY - top) / height,
    });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen flex items-center bg-white overflow-hidden py-[60px]"
    >
      {/* ================= BACKGROUND EFFECTS ================= */}

      <div className="absolute inset-0 z-[1] pointer-events-none">
        {/* Floating blobs */}
        <div className="absolute w-[500px] h-[500px] top-[-10%] right-[-5%] blur-[80px] animate-[float_20s_infinite_alternate] bg-[radial-gradient(circle,rgba(109,93,252,0.1)_0%,transparent_70%)]"></div>

        <div className="absolute w-[500px] h-[500px] bottom-[-10%] left-[-5%] blur-[80px] animate-[float_20s_infinite_alternate] [-animation-delay:-5s] bg-[radial-gradient(circle,rgba(109,93,252,0.1)_0%,transparent_70%)]"></div>

        {/* Interactive mesh */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            WebkitMaskImage:
              "radial-gradient(circle, black, transparent 80%)",
            maskImage: "radial-gradient(circle, black, transparent 80%)",
          }}
        />

        {/* Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[4px] h-[4px] rounded-full opacity-20 bg-[#6d5dfc] transition-transform duration-200 ease-out"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `translate(${(mouse.x - 0.5) * 50}px, ${
                (mouse.y - 0.5) * 50
              }px)`,
            }}
          />
        ))}
      </div>

      {/* ================= HERO CONTAINER ================= */}

      <div className="relative z-[10] w-full max-w-[1400px] mx-auto px-[5%] grid grid-cols-[1.2fr_0.8fr] items-center gap-0 max-[1100px]:grid-cols-1 max-[1100px]:text-center max-[1100px]:gap-[80px]">

        {/* ================= LEFT CONTENT ================= */}

        <div className="max-[1100px]:flex max-[1100px]:flex-col max-[1100px]:items-center max-[1100px]:p-8">
          <h1 className="font-black tracking-[-0.05em] leading-[1.14] text-black mb-6 text-[clamp(2.5rem,5.9vw,4.9rem)] drop-shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
            Exceptional Work <br />
            for{" "}
            <span className="bg-gradient-to-r from-[#6d5dfc] to-[#3b82f6] bg-clip-text text-transparent text-[clamp(2.5rem,6.2vw,5.2rem)]">
              Elite Minds.
            </span>
          </h1>

          <p className="text-[clamp(1rem,1.2vw,1.2rem)] text-[#333] max-w-[45ch] leading-[1.6] mb-12">
            We bridge the gap between human potential and digital excellence.
            Join the most ambitious engineering team in the industry.
          </p>

          {/* ACTIONS */}
          <div className="flex flex-wrap items-center gap-5 w-[120%] px-8 max-[1100px]:justify-center max-[1100px]:w-full">

            {/* BUTTON */}
            <button className="bg-black text-white border-none py-[1.1rem] px-8 rounded-full font-bold text-[0.95rem] flex items-center gap-3 tracking-[1.3px] transition-all duration-300 hover:bg-[#6d5dfc] hover:-translate-y-[5px] hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(109,93,252,0.3)] whitespace-nowrap">
              EXPLORE ROLES
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12H19M19 12L12 5M19 12L12 19" />
              </svg>
            </button>

            {/* TRUST PILL */}
            <div className="flex items-center gap-3 px-5 py-[10px] rounded-full backdrop-blur-[10px] border border-[rgba(0,0,0,0.05)] shadow-[0_5px_15px_rgba(0,0,0,0.03)] bg-[rgba(255,255,255,0.7)]">

              <div className="flex">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 ml-[-12px] first:ml-0"
                  />
                ))}
              </div>

              <span className="text-black">
                Trusted by <strong>500+</strong> clients
              </span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT VISUAL ================= */}

        <div className="relative h-[600px] flex items-center justify-center max-[1100px]:h-[450px] max-[600px]:hidden">

          <div
            className="relative w-full h-full [transform-style:preserve-3d] transition-transform duration-100 linear"
            style={{
              transform: `perspective(1200px) rotateY(${
                (mouse.x - 0.5) * 20
              }deg) rotateX(${(mouse.y - 0.5) * -10}deg)`,
            }}
          >
            {/* CARD TOP */}
            <div className="absolute w-[300px] top-[10%] right-0 translate-z-[50px] rounded-[24px] p-8 backdrop-blur-[20px] bg-[rgba(255,255,255,0.7)] border border-white shadow-[0_40px_80px_rgba(0,0,0,0.08)] z-[5]">

              <div className="text-[0.7rem] text-[#6d5dfc] mb-4 tracking-[2px] font-mono">
                01 // FE_ARCHITECT
              </div>

              <h3 className="text-[1.3rem] mb-6 leading-[1.3]">
                Next-Gen Interface Engineering
              </h3>

              <div className="flex gap-2">
                <span className="text-[0.65rem] font-bold bg-[rgba(0,0,0,0.04)] px-[10px] py-1 rounded-md">
                  React
                </span>
                <span className="text-[0.65rem] font-bold bg-[rgba(0,0,0,0.04)] px-[10px] py-1 rounded-md">
                  Web3
                </span>
              </div>
            </div>

            {/* CARD BOTTOM */}
            <div className="absolute w-[300px] bottom-[10%] left-0 translate-z-[-50px] rounded-[24px] p-8 backdrop-blur-[20px] bg-[rgba(255,255,255,0.7)] border border-white shadow-[0_40px_80px_rgba(0,0,0,0.08)] z-[5]">

              <div className="text-[0.7rem] text-[#6d5dfc] mb-4 tracking-[2px] font-mono">
                02 // CLOUD_SEC
              </div>

              <h3 className="text-[1.3rem] mb-6 leading-[1.3]">
                Distributed System Intelligence
              </h3>

              <div className="flex gap-2">
                <span className="text-[0.65rem] font-bold bg-[rgba(0,0,0,0.04)] px-[10px] py-1 rounded-md">
                  Go
                </span>
                <span className="text-[0.65rem] font-bold bg-[rgba(0,0,0,0.04)] px-[10px] py-1 rounded-md">
                  AWS
                </span>
              </div>
            </div>

            {/* ORBIT RINGS */}
            <div className="absolute top-1/2 left-1/2 w-[450px] h-[450px] border border-[rgba(0,0,0,0.03)] rounded-full animate-[spin_30s_linear_infinite] -translate-x-1/2 -translate-y-1/2"></div>

            <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] border border-[rgba(0,0,0,0.03)] rounded-full animate-[spin_20s_linear_infinite_reverse] -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersHero;
