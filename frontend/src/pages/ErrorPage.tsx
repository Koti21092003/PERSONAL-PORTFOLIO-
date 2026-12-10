import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Compass, Home, Code2, Cpu, ShieldCheck, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import LogicStream from "../components/LogicStream";
import Magnetic from "../components/Magnetic";

interface ErrorInfo {
  title: string;
  message: string;
  hint: string;
}

export const ERROR_CODES = [
  400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
  418, 421, 422, 423, 424, 425, 426, 428, 429, 431, 451, 500, 501, 502, 503, 504, 505, 506,
  507, 508, 510, 511,
] as const;

const ERRORS: Record<number, ErrorInfo> = {
  400: { title: "Bad Request", message: "The server couldn't understand the request you sent.", hint: "Check the address or form data and try again." },
  401: { title: "Unauthorized", message: "You need to sign in before you can access this resource.", hint: "Sign in with a valid account and retry." },
  402: { title: "Payment Required", message: "This resource requires payment before it can be used.", hint: "Check your subscription or billing details." },
  403: { title: "Forbidden", message: "You don't have permission to view this page.", hint: "Contact the site owner if you think this is a mistake." },
  404: { title: "Not Found", message: "This page went off the grid — the route doesn't exist in this digital universe.", hint: "Let's get you back to familiar territory." },
  405: { title: "Method Not Allowed", message: "The request method isn't supported for this resource.", hint: "Try a different action or return to the homepage." },
  406: { title: "Not Acceptable", message: "The server can't produce a response matching your request preferences.", hint: "Adjust your browser settings or try again later." },
  407: { title: "Proxy Authentication Required", message: "Your network proxy needs authentication first.", hint: "Check your proxy credentials or network settings." },
  408: { title: "Request Timeout", message: "The server waited too long for your request to complete.", hint: "Check your connection and try again." },
  409: { title: "Conflict", message: "The request conflicts with the current state of the resource.", hint: "Refresh the page and retry the action." },
  410: { title: "Gone", message: "This resource is permanently gone and no longer available.", hint: "Explore the site to find what you need." },
  411: { title: "Length Required", message: "The server needs a Content-Length header for this request.", hint: "Try again with a request that includes a body." },
  412: { title: "Precondition Failed", message: "One of your request's preconditions wasn't met.", hint: "Refresh and retry with the latest version." },
  413: { title: "Content Too Large", message: "The request payload is bigger than the server allows.", hint: "Upload a smaller file or shorten your input." },
  414: { title: "URI Too Long", message: "The URL you requested is too long to process.", hint: "Use a shorter address or go back to the homepage." },
  415: { title: "Unsupported Media Type", message: "The file format you sent isn't supported here.", hint: "Try a supported format such as JPG, PNG or PDF." },
  416: { title: "Range Not Satisfiable", message: "The requested byte range can't be served.", hint: "Reload the resource and try again." },
  417: { title: "Expectation Failed", message: "The server can't satisfy the expectations in your request headers.", hint: "Try again without custom request headers." },
  418: { title: "I'm a teapot", message: "This server refuses to brew coffee because it is, permanently, a teapot.", hint: "Nothing is broken — head back to the portfolio." },
  421: { title: "Misdirected Request", message: "The request was sent to a server that can't answer it.", hint: "Check the URL and try again." },
  422: { title: "Unprocessable Content", message: "The request was well-formed but contained invalid data.", hint: "Review the details you submitted and try again." },
  423: { title: "Locked", message: "This resource is currently locked and can't be accessed.", hint: "Try again later or contact the site owner." },
  424: { title: "Failed Dependency", message: "This request failed because a previous operation didn't succeed.", hint: "Retry the earlier step, then try again." },
  425: { title: "Too Early", message: "The server isn't ready to process this request yet.", hint: "Wait a moment and try again." },
  426: { title: "Upgrade Required", message: "You need to switch to a different protocol to continue.", hint: "Use an up-to-date browser and try again." },
  428: { title: "Precondition Required", message: "The server requires a precondition header for this request.", hint: "Retry with an up-to-date request." },
  429: { title: "Too Many Requests", message: "You've sent too many requests in a short period.", hint: "Take a breather and try again in a minute." },
  431: { title: "Request Header Fields Too Large", message: "Your request headers are too large for the server.", hint: "Clear browsing data for this site and retry." },
  451: { title: "Unavailable For Legal Reasons", message: "This resource can't be shown due to legal restrictions.", hint: "Browse other parts of the site instead." },
  500: { title: "Internal Server Error", message: "Something went wrong on the server while handling your request.", hint: "Try again in a few minutes." },
  501: { title: "Not Implemented", message: "The server doesn't support the functionality this request needs.", hint: "Return to the homepage and try another route." },
  502: { title: "Bad Gateway", message: "An upstream server returned an invalid response.", hint: "Wait a moment and try again." },
  503: { title: "Service Unavailable", message: "The server is temporarily overloaded or under maintenance.", hint: "Please check back shortly." },
  504: { title: "Gateway Timeout", message: "An upstream server took too long to respond.", hint: "Try again in a few minutes." },
  505: { title: "HTTP Version Not Supported", message: "The server doesn't support the HTTP version you're using.", hint: "Update your browser and retry." },
  506: { title: "Variant Also Negotiates", message: "A configuration error caused transparent negotiation to loop.", hint: "Try again later or contact the site owner." },
  507: { title: "Insufficient Storage", message: "The server can't store what's needed to complete the request.", hint: "Try again later after storage is freed." },
  508: { title: "Loop Detected", message: "The server detected an infinite loop while processing the request.", hint: "Refresh and try a different action." },
  510: { title: "Not Extended", message: "Further extensions are required before this request can be fulfilled.", hint: "Use an up-to-date browser and try again." },
  511: { title: "Network Authentication Required", message: "You must authenticate with the network before accessing this page.", hint: "Sign in to your network or hotspot and retry." },
};

interface ErrorPageProps {
  code: number;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ code }) => {
  const info = ERRORS[code] || ERRORS[404];
  const isServerError = code >= 500;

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
              {code} · {isServerError ? "Server Error" : "Request Error"}
            </div>

            <h1 className="text-[7rem] sm:text-[10rem] font-black leading-none tracking-tighter font-display">
              <span className="text-gradient">{code}</span>
            </h1>

            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-4 tracking-tight">
              {info.title}{" "}
              <span className="text-indigo-500">{isServerError ? "on our end" : "detected"}</span>
            </h2>

            <p className="text-zinc-500 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed font-medium mt-6">
              {info.message}
            </p>
            <p className="text-zinc-600 max-w-xl mx-auto lg:mx-0 text-sm mt-2 italic">{info.hint}</p>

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

            {/* Social row — matches Home */}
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
                    {isServerError ? <ShieldAlert className="text-indigo-400" size={44} /> : <Compass className="text-indigo-400" size={44} />}
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-2">
                      {isServerError ? "Server Fault" : "Navigation Error"}
                    </div>
                    <div className="text-2xl font-black text-white font-display uppercase tracking-tight">{info.title}</div>
                  </div>
                  <div className="w-full space-y-2 mt-2">
                    {[`Status: ${code} received`, `Type: ${isServerError ? "server" : "client"} error`, "Fallback: /home ready"].map((line, i) => (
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
          {Array(10).fill(`HTTP ${code} . ${info.title.toUpperCase()} . RECOVERY . BACK TO HOME`).map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ErrorPage;
