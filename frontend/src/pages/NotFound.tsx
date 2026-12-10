import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Compass, Home, Code2, Cpu, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import LogicStream from "../components/LogicStream";
import Magnetic from "../components/Magnetic";

const NotFound = () => {
  const quickLinks = [
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen pt-28 lg:pt-24 pb-12 flex items-center bg-black relative overflow-hidden">
      <LogicStream />

      {/* HUD data streams — same as Home */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="hud-line" style={{ left: "10%", animationDuration: "15s" }} />
        <div className="hud-line" style={{ left: "50%", animationDuration: "8s" }} />
        <div className="hud-line" style={{ left: "90%", animationDuration: "20s" }} />
      </div>

      {/* Ambient indigo / purple orbs */}
      <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-indigo-500/10 blur-[180px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-[20%] right-[0%] w-[30%] h-[30%] bg-purple-500/10 blur-[180px] rounded-full -z-10" />
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-indigo-950/20 via-transparent to-transparent" />

      {/* Side HUD indicators */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 flex flex-col gap-12 hidden xl:flex opacity-30 pointer-events-none">
        <div className="flex flex-col gap-2">
          <Code2 size={16} className="text-indigo-400" />
          <div className="h-20 w-px bg-gradient-to-b from-indigo-500/50 to-transparent" />
        </div>
        <div className="flex flex-col gap-2">
          <Cpu size={16} className="text-purple-400" />
          <div className="h-20 w-px bg-gradient-to-b from-purple-500/50 to-transparent" />
        </div>
        <div className="flex flex-col gap-2">
          <ShieldCheck size={16} className="text-emerald-400" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 py-10 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <div className="inline-block glass-premium px-6 py-2 rounded-full mb-8 text-[11px] font-bold uppercase tracking-widest text-indigo-400">
              404 · Signal Lost
            </div>

            <h1 className="text-[7rem] sm:text-[10rem] font-black leading-none tracking-tighter font-display">
              <span className="text-gradient">404</span>
            </h1>

            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-4 tracking-tight">
              This page went <span className="text-indigo-500">off the grid</span>
            </h2>

            <p className="text-zinc-500 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed font-medium mt-6">
              The route you requested doesn&apos;t exist in this digital universe. Let&apos;s get you back to familiar territory.
            </p>

            {/* CTA buttons — same treatment as Home */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <Link
                to="/"
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-[10px] flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all active:scale-95 shadow-2xl"
              >
                <Home size={14} className="mr-2" /> Back to Home
              </Link>
              <Link
                to="/projects"
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 font-black uppercase tracking-widest text-[10px] flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all active:scale-95"
              >
                <Compass size={14} className="mr-2" /> Explore Projects
              </Link>
            </div>

            {/* Quick links */}
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="px-4 py-2 rounded-xl glass text-[10px] font-black text-zinc-500 uppercase tracking-widest hover:text-white hover:border-indigo-500/30 transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Social proof row — matches Home */}
            <div className="flex items-center justify-center lg:justify-start gap-5 mt-10">
              {[
                { icon: <Github size={22} />, link: "https://github.com/Koti21092003" },
                { icon: <Linkedin size={22} />, link: "https://www.linkedin.com/in/botchu-koteswara-rao-067a54302/" },
                { icon: <Mail size={22} />, link: "mailto:koteswararaobotchu007@gmail.com" },
              ].map((s, i) => (
                <Magnetic key={i} strength={0.3}>
                  <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-all transform hover:-translate-y-1 block">
                    {s.icon}
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>

          {/* Right: Glass visual card, same frame as Home profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex justify-center relative order-first lg:order-last"
          >
            <div className="absolute inset-0 bg-indigo-600/20 blur-[120px] rounded-full scale-110 -z-10 animate-pulse" />
            <div className="relative z-10 w-full max-w-[320px] sm:w-[420px] aspect-[4/5] group">
              <div className="relative z-10 w-full h-full glass-premium rounded-[3.5rem] p-4 shadow-2xl overflow-hidden border-white/20 flex flex-col">
                <div className="w-full h-full rounded-[2.2rem] bg-[#050508] relative overflow-hidden flex flex-col items-center justify-center gap-6 p-8">
                  <div className="w-24 h-24 rounded-3xl bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center">
                    <Compass className="text-indigo-400" size={44} />
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-2">Navigation Error</div>
                    <div className="text-2xl font-black text-white font-display uppercase tracking-tight">Route not found</div>
                  </div>
                  <div className="w-full space-y-2 mt-2">
                    {["Resolving path... failed", "Searching sectors... empty", "Fallback: /home ready"].map((line, i) => (
                      <motion.div
                        key={line}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.2 }}
                        className="flex items-center gap-2 text-[9px] font-mono text-zinc-600 uppercase tracking-widest"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" /> {line}
                      </motion.div>
                    ))}
                  </div>
                  <Link
                    to="/"
                    className="mt-2 flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-[0.2em] bg-indigo-600/20 border border-indigo-500/30 px-6 py-3 rounded-2xl hover:bg-indigo-600 transition-all"
                  >
                    Reboot <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Home-style marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none opacity-50">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-24 text-[10px] font-bold text-white/5 uppercase tracking-[0.5em]"
        >
          {Array(10).fill("NAVIGATION . RECOVERY . BACK TO HOME . EXPLORE PROJECTS . 404 . SIGNAL LOST").map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
