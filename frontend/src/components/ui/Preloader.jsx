import React, { useState, useEffect } from "react";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiJavascript } from "react-icons/si";

const techStack = [
  {
    name: "React",
    icon: FaReact,
    color: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.75)",
    angle: 0,
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#4ade80",
    glow: "rgba(74, 222, 128, 0.75)",
    angle: 72,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#22c55e",
    glow: "rgba(34, 197, 94, 0.75)",
    angle: 144,
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.75)",
    angle: 216,
  },
  {
    name: "JS",
    icon: SiJavascript,
    color: "#facc15",
    glow: "rgba(250, 204, 21, 0.75)",
    angle: 288,
  },
];

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [warp, setWarp] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const warpTimer = setTimeout(() => setWarp(true), 1600);

    return () => {
      clearInterval(interval);
      clearTimeout(warpTimer);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden
                        bg-slate-100 dark:bg-[#050b14] transition-all duration-500 ease-in
                        ${warp ? "opacity-0 scale-125 pointer-events-none" : "opacity-100 scale-100"}`}
    >
      <style>{`
                .orbit-stage {
                    perspective: 1000px;
                }
                .orbit-world {
                    transform-style: preserve-3d;
                    transform: rotateX(-16deg);
                }
                .orbit-carousel {
                    transform-style: preserve-3d;
                    animation: spinY 4.5s linear infinite;
                }
                .orbit-item {
                    transform-style: preserve-3d;
                }
                .orbit-face {
                    animation: keepFront 4.5s linear infinite;
                }
                @keyframes spinY {
                    from { transform: rotateY(0deg); }
                    to   { transform: rotateY(360deg); }
                }
                @keyframes keepFront {
                    from { transform: rotateY(calc(var(--angle) * -1deg)) rotateX(16deg); }
                    to   { transform: rotateY(calc(var(--angle) * -1deg - 360deg)) rotateX(16deg); }
                }
                @keyframes corePulse {
                    0%, 100% { box-shadow: 0 0 28px rgba(99, 102, 241, 0.65); }
                    50%      { box-shadow: 0 0 50px rgba(139, 92, 246, 0.95); }
                }
                .gd-core {
                    transform: rotateX(16deg) translateZ(0px);
                    animation: corePulse 1.6s ease-in-out infinite;
                }
                .orbit-ring {
                    transform: rotateX(90deg);
                }
            `}</style>

      {/* Ambient Background Glow */}
      <div className="absolute w-[420px] h-[420px] bg-indigo-500/20 dark:bg-blue-600/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />

      {/* --- TRUE 3D ORBIT STAGE --- */}
      <div
        className={`orbit-stage relative w-80 h-60 flex items-center justify-center mb-6 transition-transform duration-500 ease-in ${
          warp ? "scale-[2.2] blur-[2px]" : "scale-100"
        }`}
      >
        {/* Shared 3D World (Z-depth yahan se control hogi) */}
        <div className="orbit-world relative w-full h-full flex items-center justify-center">
          {/* 1. Glowing Horizontal Orbit Track Ring */}
          <div className="orbit-ring absolute w-[270px] h-[270px] rounded-full border-2 border-indigo-500/35 dark:border-blue-400/30 shadow-[0_0_25px_rgba(99,102,241,0.35),inset_0_0_20px_rgba(99,102,241,0.2)] pointer-events-none" />

          {/* 2. Center <GD/> Core (Exact 3D Center me) */}
          <div
            className="gd-core absolute w-20 h-20 rounded-full flex items-center justify-center
                                    bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-600
                                    border-2 border-white/50 text-white font-black text-xl tracking-tighter select-none"
          >
            &lt;GD/&gt;
          </div>

          {/* 3. Orbiting Tech Icons (Aage aur Peeche ghoomne wale) */}
          <div className="orbit-carousel relative w-full h-full flex items-center justify-center">
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="orbit-item absolute"
                  style={{
                    transform: `rotateY(${tech.angle}deg) translateZ(135px)`,
                  }}
                >
                  <div
                    className="orbit-face flex flex-col items-center justify-center w-14 h-14 rounded-2xl
                                                   bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md
                                                   border border-gray-200 dark:border-white/20"
                    style={{
                      "--angle": tech.angle,
                      boxShadow: `0 0 20px ${tech.glow}`,
                    }}
                  >
                    <Icon size={24} style={{ color: tech.color }} />
                    <span className="text-[9px] font-bold mt-0.5 text-gray-700 dark:text-gray-200">
                      {tech.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- NAME + PROGRESS --- */}
      <div className="z-10 text-center px-4">
        <h1 className="text-3xl sm:text-4xl font-black tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-600 dark:from-blue-400 dark:via-white dark:to-purple-400">
          GANESH DUTT
        </h1>

        <div className="w-56 sm:w-64 h-1.5 bg-gray-300 dark:bg-gray-800 rounded-full mx-auto mt-4 mb-2.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full shadow-[0_0_12px_#6366f1] transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="font-mono text-xs tracking-widest uppercase text-indigo-600 dark:text-blue-400">
          {warp ? "LAUNCHING PORTFOLIO..." : `LOADING STACK • ${progress}%`}
        </p>
      </div>
    </div>
  );
};

export default Preloader;
