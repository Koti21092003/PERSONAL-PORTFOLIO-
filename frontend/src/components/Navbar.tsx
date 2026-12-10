import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Terminal, Volume2, VolumeX, Vibrate } from "lucide-react";
import { useState, useEffect } from "react";
import { useHUDSound } from "../hooks/useHUDSound";
import { db } from "../firebase";
import { doc, onSnapshot } from "firebase/firestore";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [vibrationEnabled, setVibrationEnabled] = useState(() => {
    try {
      return localStorage.getItem("portfolio_hud_vibration") !== "false" && typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
    } catch {
      return false;
    }
  });
  const location = useLocation();
  const { playClick, playHover } = useHUDSound();

  useEffect(() => {
    setSoundEnabled(localStorage.getItem("portfolio_sound_enabled") !== "false");
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Certificates", path: "/certificates" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    localStorage.setItem("portfolio_sound_enabled", String(newVal));
    if (newVal) playClick();
  };

  const toggleVibration = () => {
    const newVal = !vibrationEnabled;
    setVibrationEnabled(newVal);
    localStorage.setItem("portfolio_hud_vibration", String(newVal));
    if (newVal && typeof navigator.vibrate === "function") navigator.vibrate(20);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 print:hidden ${
        scrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`relative glass rounded-[2rem] px-6 py-3 flex justify-between items-center transition-all duration-500 ${
          scrolled ? "bg-black/60 shadow-2xl border-white/10" : "bg-transparent border-transparent"
        }`}>
          
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/20">
              <Terminal size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white uppercase tracking-tighter font-display leading-none">
                Portfolio<span className="text-indigo-500">.</span>
              </span>
              <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest mt-1 hidden sm:block">v2.1.0-PREMIUM</span>
            </div>
          </Link>

          {/* Sound Toggle (Desktop Only for now) */}
          <div className="hidden lg:flex items-center gap-2 glass px-3 py-1 rounded-full border-white/5 bg-white/5">
             <button 
               onClick={toggleSound}
               className={`p-1.5 rounded-lg transition-all ${soundEnabled ? 'text-indigo-400 bg-indigo-500/10' : 'text-zinc-600'}`}
               title={soundEnabled ? "Disable UI Feedback Audio" : "Enable UI Feedback Audio"}
              aria-label={soundEnabled ? "Disable UI sound" : "Enable UI sound"}
             >
               {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
             </button>
             <span className="text-[7px] font-black text-white/20 uppercase tracking-[0.2em] pr-2">HUD_AUDIO</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onMouseEnter={playHover}
                onClick={playClick}
                className={`relative px-5 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-white ${
                  isActive(link.path) ? "text-white" : "text-zinc-500"
                }`}
              >
                {isActive(link.path) && (
                  <motion.div 
                    layoutId="nav-active"
                    className="absolute inset-0 bg-white/5 border border-white/5 rounded-xl -z-10"
                  />
                )}
                {link.name}
              </Link>
            ))}
            
            <div className="w-px h-6 bg-zinc-800 mx-4" />
          </div>

          {/* Mobile Toggle + HUD Feedback */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleSound}
              className={`glass p-3 rounded-xl transition-colors ${soundEnabled ? "text-indigo-400" : "text-white/60"}`}
              aria-label={soundEnabled ? "Disable UI sound" : "Enable UI sound"}
              title={soundEnabled ? "Disable UI Feedback Audio" : "Enable UI Feedback Audio"}
            >
              {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            <button
              onClick={toggleVibration}
              className={`glass p-3 rounded-xl transition-colors ${vibrationEnabled ? "text-emerald-400" : "text-white/60"}`}
              aria-label={vibrationEnabled ? "Disable HUD vibration" : "Enable HUD vibration"}
              title={vibrationEnabled ? "Disable HUD vibration" : "Enable HUD vibration"}
            >
              <Vibrate size={20} />
            </button>
            <button
              className="glass p-3 rounded-xl text-white hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-24 left-4 right-4 md:hidden"
          >
            <div className="bg-zinc-950/98 backdrop-blur-none rounded-[2rem] p-6 space-y-2 border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,1)]">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all ${
                    isActive(link.path)
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* HUD Feedback — mobile */}
              <div className="mt-3 pt-4 border-t border-white/5 space-y-3">
                <div className="flex items-center justify-between px-6">
                  <div className="flex items-center gap-2">
                    {soundEnabled ? <Volume2 size={16} className="text-indigo-400" /> : <VolumeX size={16} className="text-zinc-600" />}
                    <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.25em]">HUD_SOUND</span>
                  </div>
                  <button
                    onClick={toggleSound}
                    className={`px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${soundEnabled ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400" : "bg-white/5 border-white/10 text-zinc-500"}`}
                    aria-label={soundEnabled ? "Disable UI sound" : "Enable UI sound"}
                  >
                    {soundEnabled ? "ON" : "OFF"}
                  </button>
                </div>
                <div className="flex items-center justify-between px-6">
                  <div className="flex items-center gap-2">
                    <Vibrate size={16} className={vibrationEnabled ? "text-emerald-400" : "text-zinc-600"} />
                    <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.25em]">HUD_VIBRATE</span>
                  </div>
                  <button
                    onClick={toggleVibration}
                    className={`px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${vibrationEnabled ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-white/5 border-white/10 text-zinc-500"}`}
                    aria-label={vibrationEnabled ? "Disable HUD vibration" : "Enable HUD vibration"}
                  >
                    {vibrationEnabled ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
