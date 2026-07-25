"use client";

import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  FaDiscord,
  FaGithub,
  FaTiktok,
  FaTerminal,
  FaFolderOpen,
  FaCode,
  FaMicrochip,
  FaVolumeUp,
  FaVolumeMute,
  FaLock,
  FaUnlock
} from "react-icons/fa";
import { SiRoblox } from "react-icons/si";

// ==========================================
// COMPONENT 1: MATRIX DIGITAL RAIN BACKGROUND
// ==========================================
const CanvasMatrix = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array.from({ length: columns }).map(() => 1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = 'rgba(34, 211, 238, 0.35)'; 
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 pointer-events-none" />;
};

// ==========================================
// COMPONENT 2: ALIEN TEXT ENCRYPTION
// ==========================================
const AlienText = ({ text, isUnlocked }: { text: string, isUnlocked: boolean }) => {
  const [display, setDisplay] = useState(text);
  
  useEffect(() => {
    const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノ!<>-_\\\\/[]{}—=+*^?#";
    
    if (!isUnlocked) {
      const interval = setInterval(() => {
        setDisplay(text.split('').map(c => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));
      }, 100);
      return () => clearInterval(interval);
    } else {
      let iterations = 0;
      const interval = setInterval(() => {
        setDisplay(text.split('').map((c, i) => c === ' ' ? ' ' : (i < iterations ? text[i] : chars[Math.floor(Math.random() * chars.length)])).join(''));
        if(iterations >= text.length) clearInterval(interval);
        iterations += 1/3;
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isUnlocked, text]);
  
  return <>{display}</>;
};

// ==========================================
// COMPONENT 3: DECRYPTION TEXT CARD (WORKS)
// ==========================================
const DecryptCard = ({ title, subtitle, desc, colorClass, bgHoverClass, borderHoverClass, isUnlocked }: any) => {
  const [displayTitle, setDisplayTitle] = useState(title);
  const [displaySubtitle, setDisplaySubtitle] = useState(subtitle);
  const [displayDesc, setDisplayDesc] = useState(desc);
  
  const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノ!<>-_\\\\/[]{}—=+*^?#";

  useEffect(() => {
    if (!isUnlocked) {
      const interval = setInterval(() => {
        setDisplayTitle(title.split('').map((c:any) => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));
        setDisplaySubtitle(subtitle.split('').map((c:any) => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));
        setDisplayDesc(desc.split('').map((c:any) => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));
      }, 100);
      return () => clearInterval(interval);
    } else {
       let iterations = 0;
       const maxLen = Math.max(title.length, subtitle.length, desc.length);
       const interval = setInterval(() => {
          setDisplayTitle(title.split('').map((c:any, i:any) => c === ' ' ? ' ' : (i < iterations ? title[i] : chars[Math.floor(Math.random() * chars.length)])).join(''));
          setDisplaySubtitle(subtitle.split('').map((c:any, i:any) => c === ' ' ? ' ' : (i < iterations ? subtitle[i] : chars[Math.floor(Math.random() * chars.length)])).join(''));
          setDisplayDesc(desc.split('').map((c:any, i:any) => c === ' ' ? ' ' : (i < iterations ? desc[i] : chars[Math.floor(Math.random() * chars.length)])).join(''));
          if(iterations >= maxLen) clearInterval(interval);
          iterations += 1;
       }, 30);
       return () => clearInterval(interval);
    }
  }, [isUnlocked, title, subtitle, desc]);

  const handleMouseEnter = () => {
    if (!isUnlocked) return;
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayTitle((prev: any) => 
        title.split('').map((char: any, index: number) => {
          if (char === ' ') return ' ';
          if (index < iterations) return title[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('')
      );
      if (iterations >= title.length) clearInterval(interval);
      iterations += 1 / 3; 
    }, 30);
  };

  const handleMouseLeave = () => {
    if (!isUnlocked) return;
    setDisplayTitle(title);
  };

  return (
    <div 
      className={`group relative p-4 bg-black/40 border border-white/10 ${borderHoverClass} transition-all duration-300 cursor-pointer overflow-hidden`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`absolute inset-0 ${bgHoverClass} translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500`} />
      <h3 className={`${colorClass} font-bold text-lg mb-1 relative z-10`}>{displayTitle}</h3>
      <p className="text-xs text-white/50 relative z-10 mb-2">{displaySubtitle}</p>
      <p className="text-sm text-white/80 relative z-10">{displayDesc}</p>
    </div>
  );
};

// ==========================================
// MAIN PAGE CONTENT
// ==========================================
export default function Home() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [phase, setPhase] = useState(0); 
  const [countdown, setCountdown] = useState(60);
  const [overrideCode, setOverrideCode] = useState("");
  const [fakeIp, setFakeIp] = useState("");

  const logContainerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const aliases = ["CHISA", "ARNOLDROSSY", "KAZLERZ"];
  const [nameIndex, setNameIndex] = useState(0);
  
  const isUnlocked = phase === 6;

  useEffect(() => {
    const nameInterval = setInterval(() => {
      setNameIndex((prev) => (prev + 1) % aliases.length);
    }, 3000);
    return () => clearInterval(nameInterval);
  }, [aliases.length]);

  useEffect(() => {
    setFakeIp(`${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.xx`);
  }, []);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorXSpring = useSpring(cursorX, { damping: 25, stiffness: 300, mass: 0.5 });
  const cursorYSpring = useSpring(cursorY, { damping: 25, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  // Storyline
  useEffect(() => {
    if (phase === 1) {
      const timer = setTimeout(() => {
        setPhase(2);
        setLogs(prev => [...prev, "[SUCCESS] SECURITY BREACHED. DATA IS ENCRYPTED..."]);
      }, 3500);
      return () => clearTimeout(timer);
    } 
    else if (phase === 2) {
      const timer = setTimeout(() => {
        setPhase(3);
        setLogs(prev => [...prev, "WARNING: INTRUSION DETECTED. ACTIVATING DEFENSE PROTOCOL..."]);
      }, 3500);
      return () => clearTimeout(timer);
    } 
    else if (phase === 3) {
      const timer = setTimeout(() => {
        setPhase(4);
      }, 3000);
      return () => clearTimeout(timer);
    }
    else if (phase === 4) {
      const timer = setTimeout(() => {
        setPhase(5);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Lockdown
  useEffect(() => {
    if (phase === 5 && countdown > 0) {
      const timer = setTimeout(() => setCountdown(prev => prev - 1), 333); 
      return () => clearTimeout(timer);
    } else if (phase === 5 && countdown === 0) {
      window.location.reload();
    }
  }, [phase, countdown]);

  // Hacker Log Generator
  useEffect(() => {
    if (phase === 0 || phase === 2 || phase >= 5) return; 

    const interval = setInterval(() => {
      setLogs((prev) => {
        const hex = Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase().padStart(6, '0');
        let newLog = "";

        if (phase === 1) {
          const actions = ["EXTRACTING", "DECRYPTING", "BYPASSING", "BRUTE_FORCING"];
          const targets = ["PORTFOLIO_DB", "PERSONAL_INFO", "ROOT_ACCESS", "FIREWALL"];
          const action = actions[Math.floor(Math.random() * actions.length)];
          const target = targets[Math.floor(Math.random() * targets.length)];
          newLog = `[ATTACK] ${action} ${target} ... 0x${hex}`;
        } 
        else if (phase === 3) {
          const errors = ["ACCESS_DENIED", "FATAL_ERROR", "BLOCKED_BY_FIREWALL", "CORRUPTED"];
          const error = errors[Math.floor(Math.random() * errors.length)];
          newLog = `[ERROR] 0x${hex} : ${error}`;
        } 
        else if (phase === 4) {
          const chance = Math.random();
          if (chance < 0.15) {
            newLog = "SYSTEM_OVERRIDE: DO NOT ATTEMPT TO HACK, OR BE COUNTER-HACKED!!!";
          } else if (chance < 0.25) {
            newLog = "COUNTER_MEASURE_DEPLOYED: TRACKING_ATTACKER_IP...";
          } else {
            newLog = `[ERROR] 0x${hex} : SYSTEM_LOCKDOWN_INITIATED`;
          }
        }

        const updatedLogs = [...prev, newLog];
        return updatedLogs.length > 50 ? updatedLogs.slice(updatedLogs.length - 50) : updatedLogs;
      });
    }, phase === 1 ? 250 : 80); 

    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleEnterSystem = () => {
    setPhase(1); 
    setLogs([
      "CONNECTION_ESTABLISHED...",
      "TARGET_LOCKED: ENCRYPTED_PROFILE",
      "INITIATING_BRUTE_FORCE_ATTACK...",
    ]);
    if (audioRef.current) {
      audioRef.current.play();
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const handleUnlockCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    setOverrideCode(code);
    
    if (code.trim().toLowerCase() === "/unlock") {
      setPhase(6); 
      // เปลี่ยน Log ฝั่งซ้ายเป็นคำว่า CHISA สลับกับรูปหัวใจขนาดใหญ่
      setLogs([
        "==================================",
        "[SUCCESS] SYSTEM OVERRIDE ACCEPTED",
        "ROOT ACCESS GRANTED. WELCOME MASTER.",
        "==================================",
        " ██████╗██╗  ██╗██╗███████╗ █████╗ ",
        "██╔════╝██║  ██║██║██╔════╝██╔══██╗",
        "██║     ███████║██║███████╗███████║",
        "██║     ██╔══██║██║╚════██║██╔══██║",
        "╚██████╗██║  ██║██║███████║██║  ██║",
        " ╚═════╝╚═╝  ╚═╝╚═╝╚══════╝╚═╝  ╚═╝",
        " ❤️❤️❤️         ❤️❤️❤️ ",
        "❤️❤️❤️❤️❤️     ❤️❤️❤️❤️❤️",
        "❤️❤️❤️❤️❤️❤️   ❤️❤️❤️❤️❤️❤️",
        " ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️ ",
        "   ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️   ",
        "     ❤️❤️❤️❤️❤️❤️❤️❤️❤️     ",
        "       ❤️❤️❤️❤️❤️❤️❤️       ",
        "         ❤️❤️❤️❤️❤️         ",
        "           ❤️❤️❤️           ",
        "             ❤️             "
      ]);
    }
  };

  return (
    <main className="relative flex h-screen w-full flex-col lg:flex-row overflow-hidden bg-black font-mono text-cyan-400">
      
      {/* ---------------- CUSTOM NEON CURSOR ---------------- */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400 pointer-events-none z-[9999] hidden lg:block"
        style={{ boxShadow: "0 0 10px #22d3ee, inset 0 0 10px #22d3ee", x: cursorXSpring, y: cursorYSpring, marginLeft: "-16px", marginTop: "-16px" }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#ff00ff] pointer-events-none z-[9999] hidden lg:block"
        style={{ boxShadow: "0 0 10px #ff00ff, 0 0 20px #ff00ff", x: cursorX, y: cursorY, marginLeft: "-4px", marginTop: "-4px" }}
      />

      {/* ---------------- SPLASH SCREEN ---------------- */}
      <AnimatePresence>
        {phase === 0 && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black bg-[radial-gradient(circle_at_center,#111_0%,#000_100%)]"
          >
            <div className="text-center">
              <h1 className="glitch text-4xl lg:text-6xl font-black text-white tracking-widest mb-8" data-text="RESTRICTED_AREA">
                RESTRICTED_AREA
              </h1>
              <p className="text-red-500 mb-8 animate-pulse text-sm lg:text-base">
                WARNING: UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED.
              </p>
              <button 
                onClick={handleEnterSystem}
                className="px-8 py-3 border border-cyan-500 text-cyan-400 font-bold tracking-widest hover:bg-cyan-500/20 hover:text-white hover:shadow-[0_0_20px_#22d3ee] transition-all duration-300 relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-cyan-400/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                <span className="relative">[ INITIALIZE SYSTEM ]</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- BACKGROUNDS (MATRIX + CYBER GRID) ---------------- */}
      <CanvasMatrix />
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-600/20 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#ff00ff]/20 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="cyber-grid-container z-0"><div className="cyber-grid" /></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_85%)] pointer-events-none" />
      <div className="scanlines z-10" />

      {/* ---------------- LEFT PANE: ENDLESS DATA STREAM / LOCKDOWN / CHISA & HEART ---------------- */}
      <div className="relative z-20 flex w-full lg:w-1/2 flex-col p-4 lg:p-8 h-[40vh] lg:h-screen overflow-hidden border-b lg:border-b-0 lg:border-r border-red-500/30 bg-black/60 backdrop-blur-sm">
        
        <div className="flex items-center gap-3 mb-4 border-b border-red-500/50 pb-2">
          {phase === 6 ? (
            <>
              <FaUnlock className="text-xl neon text-[#ff00ff] animate-pulse" />
              <h2 className="text-lg font-bold tracking-widest text-[#ff00ff]">SYSTEM_UNLOCKED // LOVER_MODE</h2>
            </>
          ) : (
            <>
              <FaTerminal className={`text-xl neon ${phase >= 3 ? 'text-red-500' : 'text-cyan-400'}`} />
              <h2 className={`text-lg font-bold tracking-widest ${phase >= 3 ? 'text-red-400' : 'text-cyan-300'}`}>
                {phase >= 5 ? "SYSTEM_LOCKDOWN_ACTIVE" : phase >= 3 ? "SECURITY_BREACH_DETECTED // ALERT" : "SYSTEM_OVERRIDE_IN_PROGRESS"}
              </h2>
            </>
          )}
        </div>
        
        {phase === 5 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center text-red-500 w-full h-full pb-10"
          >
            <FaLock className="text-7xl lg:text-9xl mb-4 animate-pulse drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" />
            <h2 className="text-3xl lg:text-4xl font-black tracking-widest glitch text-center" data-text="SYSTEM LOCKDOWN">
              SYSTEM LOCKDOWN
            </h2>
            <div className="text-5xl lg:text-7xl font-mono mt-4 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
              00:{countdown.toString().padStart(2, '0')}
            </div>
            
            <div className="mt-8 w-full max-w-xs flex flex-col items-center">
              <label className="text-cyan-400 text-xs mb-2 tracking-widest font-bold">TERMINAL OVERRIDE:</label>
              <input
                type="text"
                autoFocus
                placeholder="Enter command..."
                value={overrideCode}
                onChange={handleUnlockCode}
                className="w-full bg-black/60 border-2 border-red-500/50 text-center text-red-500 focus:text-cyan-400 focus:border-cyan-400 px-4 py-2 font-mono outline-none transition-all duration-300 shadow-[inset_0_0_10px_rgba(239,68,68,0.2)] focus:shadow-[inset_0_0_10px_rgba(34,211,238,0.3),0_0_15px_rgba(34,211,238,0.5)]"
              />
              <p className="mt-4 text-red-400/80 text-center text-[10px] lg:text-xs tracking-widest">
                DATA WILL BE PERMANENTLY DELETED
              </p>
            </div>
          </motion.div>
        ) : (
          <div ref={logContainerRef} className={`flex-1 overflow-y-auto pr-2 space-y-1 ${phase === 6 ? 'flex flex-col items-center justify-center text-center' : ''} text-[10px] lg:text-xs scrollbar-hide opacity-95`}>
            {logs.map((log, index) => {
              let logStyle = "text-cyan-400 opacity-80"; 
              let prefix = "attacker@kali:~#";
              let prefixStyle = "text-cyan-700";

              if (phase === 6 && (log.includes("██") || log.includes("❤️❤️"))) {
                return (
                  <div key={index} className="text-[#ff00ff] font-bold text-[9px] lg:text-xs drop-shadow-[0_0_10px_#ff00ff] whitespace-pre leading-none my-0.5">
                    {log}
                  </div>
                );
              }

              if (log.includes("DO NOT ATTEMPT TO HACK")) {
                logStyle = "text-red-500 font-bold text-sm lg:text-base bg-red-900/40 p-1 glitch border-l-4 border-red-500 my-2 uppercase";
                prefix = "";
              } else if (log.includes("[SUCCESS]") || log.includes("WELCOME MASTER") || log.includes("ROOT ACCESS")) {
                logStyle = "text-[#ff00ff] font-bold bg-[#ff00ff]/10 p-2 my-2 border-l-4 border-[#ff00ff]";
                prefix = "system@root:~#";
                prefixStyle = "text-[#ff00ff]/60";
              } else if (log.includes("WARNING: INTRUSION")) {
                logStyle = "text-yellow-400 font-bold bg-yellow-900/30 p-2 my-2 border-l-4 border-yellow-500";
                prefix = "system@def:~#";
                prefixStyle = "text-yellow-700";
              } else if (log.includes("COUNTER_MEASURE")) {
                logStyle = "text-[#ff00ff] font-bold bg-magenta-900/20 p-1";
                prefix = "system@def:~#";
                prefixStyle = "text-[#ff00ff]/50";
              } else if (log.includes("[ERROR]")) {
                logStyle = "text-red-500 opacity-90";
                prefix = "system@def:~#";
                prefixStyle = "text-red-800";
              } else if (log.includes("===")) {
                logStyle = "text-[#ff00ff] font-bold opacity-50";
                prefix = "";
              } else if (log.includes("[ATTACK]")) {
                logStyle = "text-cyan-300 opacity-80";
              } 

              return (
                <div key={index} className={logStyle}>
                  {prefix && phase !== 6 && (
                    <span className={`opacity-60 mr-2 ${prefixStyle}`}>{prefix}</span>
                  )}
                  {log}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ---------------- RIGHT PANE: PROFILE & PORTFOLIO ---------------- */}
      <motion.div 
        initial={{ opacity: 0, filter: "blur(20px)", scale: 0.95 }}
        animate={
          phase === 5 
            ? { opacity: 0, filter: "blur(30px)", scale: 0.95 }
            : phase >= 2 
              ? { opacity: 1, filter: "blur(0px)", scale: 1 }
              : { opacity: 0, filter: "blur(20px)", scale: 0.95 } 
        }
        transition={{ 
          duration: phase === 5 ? 20 : phase === 6 ? 0.5 : 1.5, 
          ease: phase === 5 ? "linear" : "easeOut" 
        }}
        className="relative z-20 flex w-full lg:w-1/2 h-[60vh] lg:h-screen flex-col items-center overflow-y-auto p-6 lg:p-12 scrollbar-hide"
        style={{ pointerEvents: phase >= 2 && phase !== 5 ? 'auto' : 'none' }}
      >
        
        {phase === 5 && (
          <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="text-red-500 font-bold tracking-widest animate-pulse border border-red-500/50 bg-black/80 px-6 py-3 shadow-[0_0_20px_#ef4444] transform -rotate-12 text-xl lg:text-2xl">
              [ DATA PURGE IN PROGRESS... ]
            </div>
          </div>
        )}

        {/* IDENTITY BADGE */}
        <div className="glass w-full max-w-xl p-8 relative group mb-8">
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400 opacity-50 group-hover:opacity-100 transition duration-500" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#ff00ff] opacity-50 group-hover:opacity-100 transition duration-500" />

          <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 w-full">
            <motion.div whileHover={{ scale: 1.05 }} className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0 border border-cyan-500/50 p-1 group overflow-hidden bg-black/50">
              <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-cyan-400/0 transition-colors z-10 pointer-events-none" />
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400 z-20" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#ff00ff] z-20" />
              
              <Image 
                src="/profile.jpg" 
                fill 
                alt="profile" 
                priority 
                className={`object-cover transition-all duration-700 ${isUnlocked ? 'grayscale-0 blur-none opacity-100' : 'grayscale blur-md opacity-40'}`} 
              />
              {!isUnlocked && (
                <div className="absolute inset-0 flex items-center justify-center z-30">
                   <FaLock className="text-cyan-400/50 text-3xl" />
                </div>
              )}
            </motion.div>

            <div className="flex-1 flex flex-col justify-between w-full">
              <div className="flex justify-between items-end border-b border-cyan-500/30 pb-2">
                <h1 className={`glitch neon text-2xl lg:text-4xl font-black tracking-widest uppercase leading-none m-0 ${isUnlocked ? 'text-[#ff00ff]' : 'text-white'}`}>
                  <AlienText text={aliases[nameIndex]} isUnlocked={isUnlocked} />
                </h1>
                <span className="text-[10px] text-cyan-500 tracking-widest bg-cyan-950/50 px-2 py-1 border border-cyan-900 shrink-0 ml-2">
                  <AlienText text="ID: #8894" isUnlocked={isUnlocked} />
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-mono my-3 bg-black/40 p-3 border border-white/5 relative">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500/50" />
                <div><span className="text-white/40">LVL:</span> <span className="text-[#ff00ff]"><AlienText text="20" isUnlocked={isUnlocked} /></span></div>
                <div><span className="text-white/40">CLASS:</span> <span className="text-cyan-400"><AlienText text="CS_STUDENT" isUnlocked={isUnlocked} /></span></div>
                <div className="col-span-2 text-[11px]"><span className="text-white/40">ROLE:</span> <span className="text-white"><AlienText text="AI DEVELOPER // FULL STACK" isUnlocked={isUnlocked} /></span></div>
              </div>

              <div className="flex items-center gap-5 text-xl pt-2 border-t border-white/5">
                <a href="https://discord.gg/ZfkPptXrcZ" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-indigo-400 hover:scale-125 hover:drop-shadow-[0_0_10px_#818cf8] transition-all cursor-pointer"><FaDiscord /></a>
                <a href="https://github.com/ArnoIdRossy" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white hover:scale-125 hover:drop-shadow-[0_0_10px_#ffffff] transition-all cursor-pointer"><FaGithub /></a>
                <a href="https://www.tiktok.com/@chisa_dev" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-cyan-400 hover:scale-125 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all cursor-pointer"><FaTiktok /></a>
                <a href="https://www.roblox.com/users/560611/profile" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-red-500 hover:scale-125 hover:drop-shadow-[0_0_10px_#ef4444] transition-all cursor-pointer"><SiRoblox /></a>
              </div>
            </div>
          </div>
        </div>

        {/* PORTFOLIO SECTION */}
        <div className="w-full max-w-xl mb-8">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-2">
            <FaFolderOpen className="text-xl text-[#ff00ff]" />
            <h2 className="text-lg font-bold tracking-widest text-white">
              <AlienText text="DATA_ARCHIVE // WORKS" isUnlocked={isUnlocked} />
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <DecryptCard 
              isUnlocked={isUnlocked}
              title="ROBLOX SCRIPT EXPLOIT" 
              subtitle="Lua Scripting & Security Testing" 
              desc="Developed advanced scripts for system vulnerability testing and analyzing server-side mechanics within the Roblox environment."
              colorClass="text-cyan-300" bgHoverClass="bg-cyan-400/5" borderHoverClass="hover:border-cyan-400"
            />
            <DecryptCard 
              isUnlocked={isUnlocked}
              title="AI MODEL TRAINING" 
              subtitle="Neural Network & Game Data" 
              desc="Trained artificial intelligence models focused on gaming behaviors, utilizing foundational datasets to optimize predictive algorithms."
              colorClass="text-[#ff00ff]" bgHoverClass="bg-[#ff00ff]/5" borderHoverClass="hover:border-[#ff00ff]"
            />
            <DecryptCard 
              isUnlocked={isUnlocked}
              title="FRONT-END DEVELOPMENT" 
              subtitle="UI/UX & Web Interface" 
              desc="Engineered responsive and interactive user interfaces using HTML, CSS, and JavaScript to deliver seamless web experiences."
              colorClass="text-green-400" bgHoverClass="bg-green-400/5" borderHoverClass="hover:border-green-400"
            />
          </div>
        </div>

        {/* TECH STACK MODULES */}
        <div className="w-full max-w-xl mb-8">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-2">
            <FaCode className="text-xl text-cyan-400" />
            <h2 className="text-lg font-bold tracking-widest text-white">
              <AlienText text="CORE_MODULES // SKILLS" isUnlocked={isUnlocked} />
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-black/40 p-3 border border-white/5">
              <div className="flex justify-between text-cyan-300 mb-2"><span><AlienText text="HTML / CSS" isUnlocked={isUnlocked}/></span><span><AlienText text="95%" isUnlocked={isUnlocked}/></span></div>
              <div className="w-full bg-black border border-cyan-500/30 h-1.5"><div className="bg-cyan-400 h-full w-[95%] shadow-[0_0_10px_#22d3ee]"></div></div>
            </div>
            <div className="bg-black/40 p-3 border border-white/5">
              <div className="flex justify-between text-green-400 mb-2"><span><AlienText text="PYTHON" isUnlocked={isUnlocked}/></span><span><AlienText text="90%" isUnlocked={isUnlocked}/></span></div>
              <div className="w-full bg-black border border-green-500/30 h-1.5"><div className="bg-green-400 h-full w-[90%] shadow-[0_0_10px_#4ade80]"></div></div>
            </div>
            <div className="bg-black/40 p-3 border border-white/5">
              <div className="flex justify-between text-[#ff00ff] mb-2"><span><AlienText text="JAVA" isUnlocked={isUnlocked}/></span><span><AlienText text="80%" isUnlocked={isUnlocked}/></span></div>
              <div className="w-full bg-black border border-[#ff00ff]/30 h-1.5"><div className="bg-[#ff00ff] h-full w-[80%] shadow-[0_0_10px_#ff00ff]"></div></div>
            </div>
            <div className="bg-black/40 p-3 border border-white/5">
              <div className="flex justify-between text-indigo-400 mb-2"><span><AlienText text="NODE.JS" isUnlocked={isUnlocked}/></span><span><AlienText text="70%" isUnlocked={isUnlocked}/></span></div>
              <div className="w-full bg-black border border-indigo-500/30 h-1.5"><div className="bg-indigo-400 h-full w-[70%] shadow-[0_0_10px_#818cf8]"></div></div>
            </div>
          </div>
        </div>

        {/* SYSTEM DIAGNOSTICS & CYBER RADAR */}
        <div className="w-full max-w-xl pb-12">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-2">
            <FaMicrochip className="text-xl text-green-400" />
            <h2 className="text-lg font-bold tracking-widest text-white">
              <AlienText text="SYS_DIAGNOSTICS // STATUS" isUnlocked={isUnlocked} />
            </h2>
          </div>
          
          <div className="bg-black/50 border border-green-500/30 p-5 text-xs text-green-400 font-mono space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-2xl group-hover:bg-green-500/10 transition-all duration-500" />
            <div className="flex justify-between border-b border-green-500/20 pb-1">
              <span><AlienText text="SECURITY_CLEARANCE:" isUnlocked={isUnlocked}/></span> <span className="text-white"><AlienText text="OFFICER_CADET" isUnlocked={isUnlocked}/></span>
            </div>
            <div className="flex justify-between border-b border-green-500/20 pb-1">
              <span><AlienText text="NEURAL_MATRIX_CORE:" isUnlocked={isUnlocked}/></span> <span className="text-cyan-400"><AlienText text="ACTIVE (PYTORCH, LLMv3)" isUnlocked={isUnlocked}/></span>
            </div>
            <div className="flex justify-between border-b border-green-500/20 pb-1">
              <span><AlienText text="DATA_MINING_UNIT:" isUnlocked={isUnlocked}/></span> <span className="text-white"><AlienText text="OPERATIONAL [MODEL_v4.2]" isUnlocked={isUnlocked}/></span>
            </div>
            <div className="flex justify-between border-b border-green-500/20 pb-1">
              <span><AlienText text="QUANTUM_ENCRYPTION:" isUnlocked={isUnlocked}/></span> <span className="text-[#ff00ff]"><AlienText text="ENABLED" isUnlocked={isUnlocked}/></span>
            </div>
          </div>

          {/* CYBER RADAR / IP TRACKER */}
          <div className="mt-4 flex items-center gap-4 p-3 bg-red-950/20 border border-red-500/30 relative overflow-hidden group">
            <div className="absolute inset-0 bg-red-500/5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 pointer-events-none" />
            
            <div className="relative w-12 h-12 rounded-full border border-red-500/50 flex-shrink-0 bg-black/50 overflow-hidden">
              <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_270deg,rgba(239,68,68,0.8)_360deg)] animate-[spin_2s_linear_infinite]" />
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-red-500/30" />
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-red-500/30" />
              <div className="absolute inset-2 rounded-full border border-red-500/30" />
            </div>
            
            <div className="font-mono text-xs z-10">
              <p className="text-red-500 font-bold tracking-widest animate-pulse">
                <AlienText text="WARNING: EXTERNAL PING DETECTED" isUnlocked={isUnlocked} />
              </p>
              <p className="text-white/60 mt-1">
                <AlienText text="TRACKING_IP:" isUnlocked={isUnlocked} /> <span className="text-white"><AlienText text={fakeIp} isUnlocked={isUnlocked} /></span>
              </p>
            </div>
          </div>

        </div>

      </motion.div>

      {/* ---------------- MUSIC PLAYER ---------------- */}
      <audio ref={audioRef} src="/bgm.mp3" loop />
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 p-4 bg-black/60 border border-cyan-500/50 rounded-full text-cyan-400 backdrop-blur-md hover:bg-cyan-500/20 hover:scale-110 hover:shadow-[0_0_15px_#22d3ee] transition-all duration-300 cursor-pointer"
      >
        {isMusicPlaying ? <FaVolumeUp className="text-xl" /> : <FaVolumeMute className="text-xl opacity-50" />}
      </button>

    </main>
  );
}