import React, { useState, useRef, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiBookOpen,
  FiInfo,
  FiMail,
  FiFileText,
  FiMoon,
  FiSun,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaMobileAlt,
  FaCode,
} from "react-icons/fa";

const navLinks = [
  { path: "/", label: "Home", icon: FiHome },
  { path: "/about", label: "About", icon: FiInfo },

  { path: "/projects", label: "Projects", icon: FiBookOpen },
  { path: "/contact", label: "Contact", icon: FiMail },
  { path: "/resume", label: "Resume", icon: FiFileText },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // LocalStorage se saved theme uthao (default: dark)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  const location = useLocation();
  const [bubbleStyle, setBubbleStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [isPopping, setIsPopping] = useState(false);
  const [ripplePath, setRipplePath] = useState(null);

  const navListRef = useRef(null);
  const linkRefs = useRef([]);

  // HTML root par 'dark' class lagao / hatao
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const updateBubblePosition = useCallback(() => {
    const activeIndex = navLinks.findIndex(
      (item) => item.path === location.pathname,
    );
    const activeEl = linkRefs.current[activeIndex];

    if (activeEl) {
      setBubbleStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });
    } else {
      setBubbleStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [location.pathname]);

  useEffect(() => {
    updateBubblePosition();
    setIsPopping(true);
    const popTimer = setTimeout(() => setIsPopping(false), 450);

    const observer = new ResizeObserver(() => updateBubblePosition());
    if (navListRef.current) {
      observer.observe(navListRef.current);
      linkRefs.current.forEach((el) => el && observer.observe(el));
    }

    window.addEventListener("resize", updateBubblePosition);
    return () => {
      clearTimeout(popTimer);
      observer.disconnect();
      window.removeEventListener("resize", updateBubblePosition);
    };
  }, [location.pathname, updateBubblePosition]);

  const handleTabClick = (path) => {
    setRipplePath(path);
    setTimeout(() => setRipplePath(null), 500);
  };

  return (
    <>
      <style>{`
                @keyframes bubbleJelly {
                    0%   { transform: scale(1, 1); }
                    30%  { transform: scale(1.16, 0.86); }
                    55%  { transform: scale(0.94, 1.08); }
                    78%  { transform: scale(1.04, 0.97); }
                    100% { transform: scale(1, 1); }
                }
                @keyframes clickRipple {
                    0%   { transform: scale(0.6); opacity: 0.75; }
                    100% { transform: scale(1.75); opacity: 0; }
                }
                .animate-jelly {
                    animation: bubbleJelly 0.48s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                .animate-click-ripple {
                    animation: clickRipple 0.5s ease-out forwards;
                }
            `}</style>

      {/* --- FLOATING 3D PILL NAVBAR (Light + Dark Adaptive) --- */}
      <div className="fixed top-5 left-0 w-full z-50 px-4 flex justify-center pointer-events-none">
        <nav
          className="pointer-events-auto flex items-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 rounded-full
                               bg-white/80 dark:bg-[#121624]/85 backdrop-blur-2xl
                               border border-gray-200 dark:border-white/10 dark:border-t-white/20
                               shadow-[0_10px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.12)]
                               transition-colors duration-300"
        >
          {/* 1. LOGO */}
          <Link
            to="/"
            onClick={() => {
              setIsOpen(false);
              handleTabClick("/");
            }}
            className="flex items-center gap-1.5 text-lg sm:text-xl font-bold tracking-tight pl-1 pr-2 select-none group"
          >
            <FaCode className="text-indigo-600 dark:text-indigo-400 text-xl group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-gray-900 dark:text-white transition-colors">
              Ganesh
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400">
              Dutt
            </span>
          </Link>

          {/* 2. DESKTOP LINKS WITH SLIDING 3D LIQUID BUBBLE */}
          <div
            ref={navListRef}
            className="hidden md:flex items-center gap-1.5 relative py-1"
          >
            {/* SINGLE SHARED 3D GLIDING BUBBLE */}
            <div
              className={`absolute top-1 bottom-1 rounded-full pointer-events-none
                                        bg-gradient-to-b from-[#9882ff] via-[#7557f5] to-[#5636d6]
                                        border-t border-white/50
                                        shadow-[0_4px_20px_rgba(124,92,250,0.55),inset_0_3px_5px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(25,10,80,0.4)]
                                        transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                                        ${isPopping ? "animate-jelly" : ""}`}
              style={{
                left: `${bubbleStyle.left}px`,
                width: `${bubbleStyle.width}px`,
                opacity: bubbleStyle.opacity,
              }}
            >
              <div className="absolute top-[2px] left-3 right-3 h-[35%] rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none" />
            </div>

            {navLinks.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              const isRippling = ripplePath === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  ref={(el) => (linkRefs.current[index] = el)}
                  onClick={() => handleTabClick(item.path)}
                  title={item.label}
                  className={`relative z-10 flex items-center justify-center rounded-full select-none
                                                transition-all duration-300 active:scale-90 ${
                                                  isActive
                                                    ? "px-5 py-2.5 text-white"
                                                    : "p-2.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                                                }`}
                >
                  {isRippling && (
                    <span className="absolute inset-0 rounded-full border-2 border-indigo-400/80 animate-click-ripple pointer-events-none" />
                  )}

                  <Icon
                    className={`text-lg shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "scale-110 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
                        : ""
                    }`}
                  />

                  <span
                    className={`grid transition-all duration-300 ease-out ${
                      isActive
                        ? "grid-cols-[1fr] opacity-100 ml-2"
                        : "grid-cols-[0fr] opacity-0 ml-0"
                    }`}
                  >
                    <span className="overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide">
                      {item.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* 3. VERTICAL DIVIDER */}
          <div className="hidden md:block w-[1px] h-6 bg-gray-300 dark:bg-white/10"></div>

          {/* 4. THEME TOGGLE BUTTON (Desktop + Mobile dono par) */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className="flex items-center justify-center p-2.5 rounded-full text-indigo-600 dark:text-cyan-400 hover:bg-indigo-500/10 dark:hover:bg-cyan-400/10 active:scale-90 transition-all duration-300 hover:rotate-12"
          >
            {darkMode ? (
              <FiSun className="text-lg text-yellow-400" />
            ) : (
              <FiMoon className="text-lg" />
            )}
          </button>

          {/* 5. MOBILE HAMBURGER BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 active:scale-90 transition"
          >
            <FiMenu className="text-xl" />
          </button>
        </nav>
      </div>

      {/* --- MOBILE SIDE DRAWER --- */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white/95 dark:bg-[#121624]/95 backdrop-blur-xl border-l border-gray-200 dark:border-white/10 z-[70] transform transition-all duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10">
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Menu
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
            >
              <FiX size={24} />
            </button>
          </div>

          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all duration-300 active:scale-95 ${
                    isActive
                      ? "text-white font-semibold bg-gradient-to-b from-[#9882ff] via-[#7557f5] to-[#5636d6] border-t border-white/40 shadow-[0_0_18px_rgba(124,92,250,0.55)]"
                      : "text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  <Icon className="text-lg" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-auto">
            <div className="w-full h-[1px] bg-gray-200 dark:bg-white/10 mb-6"></div>
            <p className="text-gray-500 text-sm mb-4">Connect with me</p>
            <div className="flex gap-4">
              <a
                href="https://github.com/ganeshdutt100"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800/80 rounded-full text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition border border-gray-200 dark:border-white/10"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ganesh-dutt-514a94243/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800/80 rounded-full text-gray-600 dark:text-gray-400 hover:text-blue-500 transition border border-gray-200 dark:border-white/10"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/webgyaan.hub/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800/80 rounded-full text-gray-600 dark:text-gray-400 hover:text-pink-500 transition border border-gray-200 dark:border-white/10"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="tel:+917078404837"
                className="p-3 bg-gray-100 dark:bg-gray-800/80 rounded-full text-gray-600 dark:text-gray-400 hover:text-green-500 transition border border-gray-200 dark:border-white/10"
              >
                <FaMobileAlt size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
