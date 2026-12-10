import { Github, Linkedin, Mail, Twitter, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import VisitorLog from './VisitorLog';
import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, onSnapshot } from "firebase/firestore";

const Footer = () => {
  const [links, setLinks] = useState({
    github: "#",
    linkedin: "#",
    email: "mailto:koteswararaobotchu007@gmail.com",
    name: "Botchu Koteswararao"
  });
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "profile"), (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setLinks({
          github: data.github || "#",
          linkedin: data.linkedin || "#",
          email: data.email ? `mailto:${data.email}` : "mailto:koteswararaobotchu007@gmail.com",
          name: data.name || "Botchu Koteswararao"
        });
      }
    });

    const unsubVisitors = onSnapshot(doc(db, "analytics", "visitors"), (doc) => {
      if (doc.exists()) {
        setVisitorCount(doc.data().count || 0);
      }
    });

    return () => {
      unsub();
      unsubVisitors();
    };
  }, []);

  return (
    <footer className="bg-black bg-gradient-to-b from-indigo-950/10 via-black to-black py-20 relative overflow-hidden bg-grid border-t border-indigo-500/10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Site-wide hand-crafted signature */}
        <div className="mb-16 pb-10 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
              Hand-Crafted
            </p>
          </div>
          <h3 className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-tight text-white font-display">
            Written line by line<span className="text-indigo-500">.</span>
          </h3>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-zinc-500">
            No templates. No page builders. No AI was used to build this website — every page,
            component and interaction is designed and coded by hand.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-12 sm:gap-20 mb-20">
          
          {/* Brand Visual */}
          <div className="max-w-xs">
            <Link to="/" className="text-3xl font-black text-white uppercase tracking-tighter font-display mb-6 block">
              Portfolio<span className="text-indigo-500">.</span>
            </Link>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed mb-8">
              Pushing the boundaries of digital interfaces with high-performance code and professional-grade layouts. Ready to work and open to new opportunities.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Github size={20}/>, link: links.github },
                { icon: <Linkedin size={20}/>, link: links.linkedin },
                { icon: <Mail size={20}/>, link: links.email }
              ].map((social, i) => (
                <a key={i} href={social.link} target="_blank" className="p-3 glass rounded-xl text-zinc-600 hover:text-white hover:bg-indigo-600 transition-all">
                  {social.icon}
                </a>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/5">
               <VisitorLog />
            </div>
          </div>

          {/* Quick Connect */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-24">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-900 pb-2">Navigation</h4>
              <nav className="flex flex-col gap-4">
                 {[
                   { name: "About", path: "/about" },
                   { name: "Skills", path: "/skills" },
                   { name: "Projects", path: "/projects" },
                   { name: "Resume", path: "/resume" },
                   { name: "Contact", path: "/contact" },
                 ].map(item => (
                   <Link key={item.name} to={item.path} className="text-xs font-bold text-zinc-500 hover:text-indigo-400 transition-colors uppercase tracking-widest">{item.name}</Link>
                 ))}
              </nav>
            </div>
            
            <div className="space-y-6">
               <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-900 pb-2">Status</h4>
               <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-500" />
                   <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Active</span>
                 </div>
                 <div className="flex items-center gap-2 opacity-30">
                   <div className="w-2 h-2 rounded-full bg-indigo-500" />
                   <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Deployed</span>
                 </div>
               </div>
            </div>

            <div className="space-y-6 col-span-2 sm:col-span-1">
               <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-900 pb-2">Auth</h4>
               <Link to="/admin" className="glass px-4 py-2 rounded-xl inline-flex items-center text-xs font-bold text-zinc-500 hover:text-white transition-all uppercase tracking-widest">
                 <ShieldCheck size={14} className="mr-2" /> Gateway
               </Link>
            </div>
          </div>

        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-8 text-center sm:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} {links.name.toUpperCase()} • Building Digital Value
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-4 text-[9px] font-bold text-zinc-800 uppercase tracking-widest">
               <span>Hand-crafted with care</span>
               <div className="w-1 h-1 rounded-full bg-zinc-800" />
               <span>Srikakulam, India</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center sm:items-end">
               <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">
                Centurion University Student
               </span>
               <span className="text-[9px] font-bold text-zinc-800 uppercase tracking-widest mt-1">Visit Count: {visitorCount.toLocaleString()}</span>
            </div>
            <div className="h-8 w-px bg-zinc-900 hidden sm:block" />
            <div className="hidden sm:flex flex-col items-end">
               <span className="text-[8px] text-zinc-700 font-black uppercase tracking-widest">Current Status</span>
               <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest">Actively Building</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Blur — Home-style indigo + purple orbs */}
      <div className="absolute top-[10%] left-[-10%] w-[300px] h-[300px] bg-indigo-600/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[350px] h-[350px] bg-purple-600/10 blur-[120px] rounded-full" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
    </footer>
  );
};

export default Footer;
