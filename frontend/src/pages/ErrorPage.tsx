import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Compass, Home, Code2, Cpu, ShieldCheck } from "lucide-react";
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

// A hand-written handler for every status code — the page shows the actual guard
// that produces the response instead of a stock error template.
const SNIPPETS: Record<number, string[]> = {
  400: [
    `// reject malformed payloads`,
    `const parsed = schema.safeParse(body);`,
    `if (!parsed.success) {`,
    `  return res.status(400).send("bad request");`,
    `}`,
  ],
  401: [
    `// no valid session on this route`,
    `if (!session?.user) {`,
    `  return res.status(401).send("unauthorized");`,
    `}`,
  ],
  402: [
    `// premium sector requires payment`,
    `if (!user.plan?.active) {`,
    `  return res.status(402).send("payment required");`,
    `}`,
  ],
  403: [
    `// role gate on a protected sector`,
    `if (user.role !== "owner") {`,
    `  return res.status(403).send("forbidden");`,
    `}`,
  ],
  404: [
    `// route missing from the manifest`,
    `const route = manifest[req.path];`,
    `if (!route) {`,
    `  return res.status(404).send("off the grid");`,
    `}`,
  ],
  405: [
    `// method guard on the endpoint`,
    `if (req.method !== "GET") {`,
    `  res.set("Allow", "GET");`,
    `  return res.status(405).send("method not allowed");`,
    `}`,
  ],
  406: [
    `// client cannot accept our response`,
    `if (!req.accepts("text/html")) {`,
    `  return res.status(406).send("not acceptable");`,
    `}`,
  ],
  407: [
    `// proxy handshake missing`,
    `res.set("Proxy-Authenticate",`,
    `  'Basic realm="core"');`,
    `return res.status(407).send("proxy auth required");`,
  ],
  408: [
    `// client took too long to finish`,
    `req.setTimeout(5000, () => {`,
    `  res.status(408).send("request timeout");`,
    `});`,
  ],
  409: [
    `// stale write against current state`,
    `if (doc.version !== body.version) {`,
    `  return res.status(409).send("conflict");`,
    `}`,
  ],
  410: [
    `// endpoint retired, kept as a tombstone`,
    `app.all("/legacy", (req, res) => {`,
    `  res.status(410).send("permanently gone");`,
    `});`,
  ],
  411: [
    `// uploads must declare their size`,
    `if (!req.headers["content-length"]) {`,
    `  return res.status(411).send("length required");`,
    `}`,
  ],
  412: [
    `// entity tag no longer matches`,
    `if (req.get("If-Match") !== etag) {`,
    `  return res.status(412).send("precondition failed");`,
    `}`,
  ],
  413: [
    `// guard the upload ceiling`,
    `if (bytes > MAX_UPLOAD) {`,
    `  return res.status(413).send("content too large");`,
    `}`,
  ],
  414: [
    `// absurdly long URL`,
    `if (req.originalUrl.length > 2048) {`,
    `  return res.status(414).send("uri too long");`,
    `}`,
  ],
  415: [
    `// images only in this sector`,
    `if (!req.is("image/*")) {`,
    `  return res.status(415).send("unsupported media type");`,
    `}`,
  ],
  416: [
    `// byte range outside the file`,
    `if (range.start >= fileSize) {`,
    `  return res.status(416).send("range not satisfiable");`,
    `}`,
  ],
  417: [
    `// expectation we cannot meet`,
    `if (req.get("Expect") === "100-continue") {`,
    `  return res.status(417).send("expectation failed");`,
    `}`,
  ],
  418: [
    `// RFC 2324, taken very seriously`,
    `if (req.get("X-Brew") === "coffee") {`,
    `  return res.status(418).send("i'm a teapot");`,
    `}`,
  ],
  421: [
    `// connection reused for the wrong host`,
    `if (req.hostname !== expectedHost) {`,
    `  return res.status(421).send("misdirected request");`,
    `}`,
  ],
  422: [
    `// valid JSON, invalid meaning`,
    `const parsed = schema.safeParse(body);`,
    `if (!parsed.success) {`,
    `  return res.status(422).json(parsed.error);`,
    `}`,
  ],
  423: [
    `// locked by another editor`,
    `if (doc.lockedBy) {`,
    `  return res.status(423).send("locked");`,
    `}`,
  ],
  424: [
    `// an earlier dependency failed`,
    `if (deps.some((dep) => !dep.ok)) {`,
    `  return res.status(424).send("failed dependency");`,
    `}`,
  ],
  425: [
    `// replay window is not open yet`,
    `if (Date.now() < replayAfter) {`,
    `  return res.status(425).send("too early");`,
    `}`,
  ],
  426: [
    `// protocol upgrade required`,
    `if (req.httpVersion !== "2.0") {`,
    `  res.set("Upgrade", "HTTP/2");`,
    `  return res.status(426).send("upgrade required");`,
    `}`,
  ],
  428: [
    `// writes must be conditional`,
    `if (!req.get("If-Match")) {`,
    `  return res.status(428).send("precondition required");`,
    `}`,
  ],
  429: [
    `// slow down, visitor`,
    `const hits = await limiter.get(ip);`,
    `if (hits > LIMIT) {`,
    `  return res.status(429).send("too many requests");`,
    `}`,
  ],
  431: [
    `// oversized header block`,
    `if (headerBytes(req) > 8192) {`,
    `  return res.status(431).send("headers too large");`,
    `}`,
  ],
  451: [
    `// removed for legal reasons`,
    `if (article.region === "restricted") {`,
    `  return res.status(451)`,
    `    .send("unavailable for legal reasons");`,
    `}`,
  ],
  500: [
    `// last line of defense`,
    `app.use((err, req, res, next) => {`,
    `  console.error(err);`,
    `  res.status(500).send("internal server error");`,
    `});`,
  ],
  501: [
    `// capability not wired up yet`,
    `if (!handlers[req.method]) {`,
    `  return res.status(501).send("not implemented");`,
    `}`,
  ],
  502: [
    `// upstream returned something odd`,
    `if (!upstream.ok) {`,
    `  return res.status(502).send("bad gateway");`,
    `}`,
  ],
  503: [
    `// draining before the next deploy`,
    `if (server.draining) {`,
    `  res.set("Retry-After", "120");`,
    `  return res.status(503).send("service unavailable");`,
    `}`,
  ],
  504: [
    `// upstream missed the deadline`,
    `if (upstream.timedOut) {`,
    `  return res.status(504).send("gateway timeout");`,
    `}`,
  ],
  505: [
    `// ancient HTTP version`,
    `if (req.httpVersionMajor < 1) {`,
    `  return res.status(505)`,
    `    .send("http version not supported");`,
    `}`,
  ],
  506: [
    `// negotiation found a loop`,
    `if (negotiation.loop) {`,
    `  return res.status(506).send("variant also negotiates");`,
    `}`,
  ],
  507: [
    `// out of storage mid-write`,
    `if (disk.free < payload.size) {`,
    `  return res.status(507).send("insufficient storage");`,
    `}`,
  ],
  508: [
    `// redirects chasing their own tail`,
    `if (hops > MAX_HOPS) {`,
    `  return res.status(508).send("loop detected");`,
    `}`,
  ],
  510: [
    `// extension required, none offered`,
    `if (!req.get("A-IM")) {`,
    `  return res.status(510).send("not extended");`,
    `}`,
  ],
  511: [
    `// captive portal needs a login`,
    `if (!network.authenticated) {`,
    `  return res.status(511).send("network auth required");`,
    `}`,
  ],
};

// Tiny tokenizer: comments, strings, keywords and status numbers get colour.
const highlightCode = (line: string): ReactNode[] => {
  const tokenPattern =
    /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(const|let|if|else|return|await|async|throw|new|function|export|from|true|false|null)\b|\b(\d{3})\b/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(line)) !== null) {
    if (match.index > lastIndex) parts.push(line.slice(lastIndex, match.index));
    const [token, comment, text, keyword] = match;
    parts.push(
      <span
        key={`${match.index}-${token}`}
        className={
          comment
            ? "text-zinc-600 italic"
            : text
              ? "text-emerald-400"
              : keyword
                ? "text-indigo-400"
                : "text-amber-300"
        }
      >
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) parts.push(line.slice(lastIndex));
  return parts;
};

interface ErrorPageProps {
  code: number;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ code }) => {
  const info = ERRORS[code] || ERRORS[404];
  const isServerError = code >= 500;
  const snippet = SNIPPETS[code] ?? SNIPPETS[404];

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

          {/* Right: hand-crafted code editor for this status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative order-first lg:order-last w-full max-w-[560px] mx-auto"
          >
            <div className="absolute inset-0 bg-indigo-600/20 blur-[120px] rounded-full scale-110 -z-10 animate-pulse" />
            <div className="relative z-10 glass-premium rounded-[2.5rem] p-2.5 shadow-2xl border-white/20">
              <div className="rounded-[1.9rem] bg-[#050508] border border-white/5 overflow-hidden">
                {/* Window chrome */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-white/5 bg-white/[0.02]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 shrink-0" />
                    <span className="ml-2.5 text-[9px] font-mono text-zinc-600 tracking-wider truncate">
                      errors/{code}.ts
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[8px] font-black uppercase tracking-[0.18em] text-emerald-400 shrink-0">
                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                    Hand-crafted code
                  </span>
                </div>

                {/* Code */}
                <div className="px-4 sm:px-5 py-5 font-mono text-[9.5px] sm:text-[11px] leading-[1.9] overflow-x-auto">
                  {snippet.map((line, index) => (
                    <motion.div
                      key={`${code}-${index}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.12 }}
                      className="flex gap-4 whitespace-pre"
                    >
                      <span className="w-4 shrink-0 text-right text-zinc-700 select-none">{index + 1}</span>
                      <span className="text-zinc-300">{highlightCode(line)}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-t border-white/5 bg-white/[0.02]">
                  <div className="flex items-center gap-2 min-w-0 text-[9px] font-mono">
                    <span className={`shrink-0 ${isServerError ? "text-rose-400" : "text-indigo-400"}`}>
                      ● HTTP {code}
                    </span>
                    <span className="hidden sm:inline text-zinc-700">|</span>
                    <span className="hidden sm:inline text-zinc-600 truncate">
                      hand-written · no templates
                    </span>
                  </div>
                  <Link
                    to="/"
                    className="shrink-0 flex items-center gap-1.5 text-[9px] font-black text-white uppercase tracking-[0.2em] hover:text-indigo-400 transition-colors"
                  >
                    Reboot <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-600">
              Every status handled by hand · zero stock pages
            </p>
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
