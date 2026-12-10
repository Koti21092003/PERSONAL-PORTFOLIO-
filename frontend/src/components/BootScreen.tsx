
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOT_LINES = [
  "BIOS v2.1.0-PREMIUM ............ OK",
  "CPU: KOTI.AI Virtual Core ...... READY",
  "Memory diagnostics ............ PASSED",
  "Initializing KOTI.AI kernel.... OK",
  "Loading React.js modules....... DONE",
  "Loading Vite development core.. DONE",
  "Loading Tailwind CSS........... OK",
  "Connecting Firebase services... CONNECTED",
  "Mounting routes: / /about /projects /skills",
  "Optimizing portfolio interface. DONE",
  "Establishing secure session.... READY",
  "Starting portfolio services... OK",
  "All systems operational....... SUCCESS",
];

const BootScreen: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem("portfolio_booted") !== "true";
    } catch {
      return true;
    }
  });

  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    const timers: number[] = [];

    const schedule = (callback: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        if (!cancelled) callback();
      }, delay);

      timers.push(timer);
    };

    BOOT_LINES.forEach((line, index) => {
      schedule(() => {
        setLines((previous) => [...previous, line]);
        setProgress(
          Math.round(((index + 1) / BOOT_LINES.length) * 100)
        );
      }, 350 * (index + 1));
    });

    schedule(() => {
      setDone(true);

      try {
        sessionStorage.setItem("portfolio_booted", "true");
      } catch {
        // Storage unavailable.
      }

      schedule(() => {
        setVisible(false);
      }, 1300);
    }, 350 * (BOOT_LINES.length + 1));

    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="koti-boot"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(15px)",
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#070816] font-mono print:hidden"
        >
          {/* BACKGROUND */}

          <div className="absolute inset-0 bg-gradient-to-br from-[#080B1C] via-[#10102B] to-[#090817]" />

          {/* ANIMATED GRADIENT ORBS */}

          <motion.div
            className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-indigo-600/20 blur-[140px]"
            animate={{
              x: [0, 100, 0],
              y: [0, 70, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />

          <motion.div
            className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[150px]"
            animate={{
              x: [0, -80, 0],
              y: [0, -60, 0],
              scale: [1, 1.25, 1],
            }}
            transition={{ duration: 9, repeat: Infinity }}
          />

          <motion.div
            className="absolute right-[20%] top-[10%] h-64 w-64 rounded-full bg-blue-500/10 blur-[110px]"
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.4, 1],
            }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          {/* BACKGROUND GRID */}

          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(129,140,248,0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(129,140,248,0.2) 1px, transparent 1px)
              `,
              backgroundSize: "45px 45px",
            }}
          />

          {/* FLOATING PARTICLES */}

          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-indigo-300"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 61) % 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.1, 0.8, 0.1],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 3 + (i % 4),
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}

          {/* ROTATING RINGS */}

          <motion.div
            className="absolute h-[550px] w-[550px] rounded-full border border-indigo-400/10"
            animate={{ rotate: 360 }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <motion.div
            className="absolute h-[650px] w-[650px] rounded-full border border-purple-400/10 border-dashed"
            animate={{ rotate: -360 }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* MAIN CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative z-10 w-full max-w-2xl px-5"
          >
            {/* BRAND LOGO */}

            <div className="mb-8 text-center">
              <motion.h1
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, type: "spring" }}
                className="text-5xl font-black tracking-tight sm:text-7xl"
              >
                <span className="text-white">KOTI</span>
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  .AI
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-3 text-[10px] tracking-[0.5em] text-indigo-300 sm:text-xs"
              >
                DEVELOPER PORTFOLIO SYSTEM
              </motion.p>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 100 }}
                transition={{ duration: 1 }}
                className="mx-auto mt-4 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
              />
            </div>

            {/* TERMINAL WINDOW */}

            <div className="relative overflow-hidden rounded-2xl border border-indigo-400/20 bg-[#101329]/85 shadow-[0_0_80px_rgba(79,70,229,0.16)] backdrop-blur-2xl">

              {/* TERMINAL HEADER */}

              <div className="flex items-center justify-between border-b border-indigo-400/15 bg-indigo-500/[0.07] px-5 py-4">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>

                <span className="text-[9px] font-bold tracking-widest text-indigo-300 sm:text-[11px]">
                  KOTI_BIOS_TERMINAL v2.1.0
                </span>

                <span className="flex items-center gap-1.5 text-[9px] font-bold text-indigo-400">
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="h-2 w-2 rounded-full bg-indigo-400"
                  />
                  {done ? "READY" : "BOOTING"}
                </span>
              </div>

              {/* TERMINAL BODY */}

              <div className="min-h-[340px] p-5 sm:p-7">

                <div className="mb-6 flex items-center justify-between text-[10px] tracking-widest">
                  <span className="text-zinc-500">
                    SYSTEM INITIALIZATION
                  </span>

                  <span className="text-indigo-400">
                    {done ? "COMPLETE" : "IN PROGRESS"}
                  </span>
                </div>

                <div className="space-y-3">
                  {lines.map((line, index) => (
                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                        x: -20,
                        filter: "blur(5px)",
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        filter: "blur(0px)",
                      }}
                      transition={{ duration: 0.4 }}
                      className="flex items-start gap-3 text-[10px] sm:text-xs"
                    >
                      <span className="shrink-0 text-indigo-400">
                        [{String(index + 1).padStart(2, "0")}]
                      </span>

                      <span className="break-all text-zinc-300">
                        {line}
                      </span>

                      <span className="ml-auto shrink-0 text-indigo-400">
                        ✓
                      </span>
                    </motion.div>
                  ))}

                  {!done && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                      className="inline-block text-lg text-indigo-400"
                    >
                      ▌
                    </motion.span>
                  )}
                </div>

                {/* SUCCESS MESSAGE */}

                {done && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mt-7 rounded-xl border border-indigo-400/20 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 p-5 text-center"
                  >
                    <motion.div
                      animate={{
                        textShadow: [
                          "0 0 5px #818CF8",
                          "0 0 20px #818CF8",
                          "0 0 5px #818CF8",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-sm font-black tracking-widest text-indigo-300"
                    >
                      SYSTEM READY ✓
                    </motion.div>

                    <p className="mt-2 text-xs text-zinc-400">
                      Welcome, visitor. Explore my digital world.
                    </p>
                  </motion.div>
                )}
              </div>

              {/* PROGRESS BAR */}

              <div className="border-t border-indigo-400/15 bg-black/20 px-5 py-5">

                <div className="mb-3 flex justify-between text-[10px] font-bold tracking-widest">
                  <span className="text-zinc-500">
                    LOADING PORTFOLIO
                  </span>

                  <span className="text-indigo-300">
                    {progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-indigo-950">
                  <motion.div
                    className="relative h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-[0_0_18px_rgba(99,102,241,0.8)]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.45 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/40"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </motion.div>
                </div>
              </div>

              {/* SCANNING LIGHT */}

              <motion.div
                className="pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent"
                animate={{ top: ["0%", "100%"] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>

            {/* FOOTER */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 flex justify-between text-[9px] font-semibold tracking-widest text-indigo-400/70"
            >
              <span>DESIGNED & DEVELOPED BY KOTI</span>
              <span>CREATIVE MODE ENABLED</span>
            </motion.div>
          </motion.div>

          {/* SCREEN VIGNETTE */}

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootScreen;
