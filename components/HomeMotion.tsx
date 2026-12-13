"use client";
import { useEffect, useRef, useState } from "react";

/* ---------- scroll reveal primitives ---------- */
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setInView(true); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }),
      { threshold, rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** One masked heading line that rises into place on scroll. */
export function RevealLine({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.05);
  return (
    <span ref={ref} className={`reveal-line ${inView ? "is-in" : ""} ${className}`}>
      <span style={{ transitionDelay: `${delay}ms` }}>{children}</span>
    </span>
  );
}

export function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.05);
  return (
    <div ref={ref} className={`fade-up ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- header ---------- */
export function SiteHeader({ services }: { services: string[] }) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const nav = [
    { label: "Home", href: "#home", active: true },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services", dropdown: true },
    { label: "Work", href: "#work" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 px-4 sm:px-5 ${mounted ? "is-mounted" : ""} ${scrolled ? "pt-2 sm:pt-2.5" : "pt-4 sm:pt-5"}`}>
      <div className={`panel relative mx-auto flex max-w-[1400px] items-center justify-between gap-4 overflow-visible rounded-full pl-6 pr-2.5 transition-all duration-500 ${scrolled ? "h-14 shadow-[0_24px_64px_rgba(0,0,0,.72)] backdrop-blur-2xl" : "h-16 shadow-[0_18px_50px_rgba(0,0,0,.5)] backdrop-blur-xl"}`}>
        <a href="#home" className="group font-display text-[28px] font-extrabold leading-none text-white">
          ZiHaD<span className="logo-dot text-primary">.</span>
        </a>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-black/45 p-1.5 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <span key={n.label} className="relative" onMouseEnter={() => n.dropdown && setDrop(true)} onMouseLeave={() => n.dropdown && setDrop(false)}>
              <a
                href={n.href}
                onClick={n.dropdown ? (e) => { e.preventDefault(); setDrop((d) => !d); } : undefined}
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-px ${
                  n.active ? "bg-primary text-black" : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {n.label}
                {n.dropdown && <span className={`text-[10px] transition-transform ${drop ? "rotate-180" : ""}`}>▾</span>}
              </a>
              {n.dropdown && drop && (
                <span className="panel absolute left-1/2 top-[calc(100%+14px)] block w-72 -translate-x-1/2 rounded-3xl p-2 shadow-[0_28px_60px_rgba(0,0,0,.6)] backdrop-blur-xl">
                  {services.map((s, i) => (
                    <a key={s} href="#services" onClick={() => setDrop(false)} className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[15px] font-medium text-gray-200 transition hover:bg-white/[0.07] hover:text-primary">
                      <span className="text-xs font-bold text-primary">0{i + 1}</span>{s}
                    </a>
                  ))}
                </span>
              )}
            </span>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="group hidden h-11 w-[150px] items-center justify-center gap-1.5 rounded-full bg-primary text-[15px] font-bold text-black shadow-[0_10px_28px_color-mix(in_srgb,var(--primary,#c6f21e)_30%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:flex">
            Book a Call <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden">
            <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
        <span className="absolute bottom-0 left-8 right-8 h-[2px] overflow-hidden rounded-full bg-white/[0.06]">
          <span className="block h-full rounded-full bg-primary transition-[width] duration-150 ease-out" style={{ width: `${progress * 100}%` }} />
        </span>
      </div>
      {open && (
        <nav className="panel mx-auto mt-2 max-w-[1400px] rounded-[28px] p-3 backdrop-blur-xl lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)}
              className={`block rounded-2xl px-4 py-3 font-display text-lg font-bold ${n.active ? "text-primary" : "text-white"}`}>
              {n.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 flex h-12 items-center justify-center rounded-full bg-primary font-bold text-black">
            Book a Call →
          </a>
        </nav>
      )}
    </header>
  );
}

/* ---------- hero live event card ---------- */
const EVENTS = ["page_view", "add_to_cart", "begin_checkout", "purchase"];
export function LiveEventCard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % EVENTS.length), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="glass-chip animate-float-card w-[218px] rounded-3xl p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-gray-300">
          <span className="pulse-dot h-2 w-2 rounded-full bg-primary" /> Live event
        </span>
        <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">Fired</span>
      </div>
      <p key={EVENTS[i]} className="event-in mt-2.5 font-mono text-[17px] font-semibold text-white">{EVENTS[i]}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <span className="text-[11.5px] leading-tight text-gray-400">GA4 · GTM · Meta CAPI<br />deduplicated</span>
        <svg width="64" height="26" viewBox="0 0 64 26" fill="none" aria-hidden>
          <polyline key={EVENTS[i]} className="spark-draw" points="0,21 10,17 20,19 30,11 40,13 50,6 64,3" stroke="var(--primary,#c6f21e)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- statement word scrub ---------- */
export function StatementScrub({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const start = window.innerHeight * 0.88;
        const end = window.innerHeight * 0.34;
        setProgress(Math.min(1, Math.max(0, (start - r.top) / (start - end))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const words = text.split(" ");
  return (
    <p ref={ref} className="font-display text-[clamp(2.1rem,5.2vw,4.25rem)] font-semibold leading-[1.14] tracking-[-0.03em]">
      {words.map((w, i) => (
        <span key={i} style={{ color: i / words.length <= progress ? "#fff" : "#2A2F3A", transition: "color .25s ease" }}>
          {w}{i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/* ---------- work slider ---------- */
export interface WorkProject {
  id: string; title: string; description: string; category: string; technologies: string[];
}
const CARD_GRADIENTS = [
  "linear-gradient(135deg,#0b3b36,#0e5a4a 55%,#123a2a)",
  "linear-gradient(135deg,#1d1440,#3b1d7a 55%,#101a3d)",
  "linear-gradient(135deg,#0a2e1f,#14532d 55%,#0b3b36)",
  "linear-gradient(135deg,#2a1450,#4c1d95 55%,#172554)",
  "linear-gradient(135deg,#083344,#155e75 55%,#134e4a)",
  "linear-gradient(135deg,#1e1b4b,#3730a3 55%,#0f2a3d)",
];
export function WorkSection({ projects }: { projects: WorkProject[] }) {
  const [index, setIndex] = useState(0);
  const max = Math.max(0, projects.length - 2);
  const go = (dir: number) => setIndex((v) => Math.min(max, Math.max(0, v + dir)));
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-extrabold leading-[1.02] text-white">
            <RevealLine>Real Projects. Real</RevealLine>
            <RevealLine delay={110}>Implementations<span className="text-primary">.</span></RevealLine>
          </h2>
        </div>
        <div className="flex items-center gap-3 pb-1">
          <a href="#work" className="hidden h-14 items-center rounded-full border border-white/20 px-6 font-semibold text-white transition hover:border-primary hover:text-primary sm:flex">
            View All Work
          </a>
          <button onClick={() => go(-1)} disabled={index === 0} aria-label="Previous projects"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 text-xl text-white transition enabled:hover:border-primary enabled:hover:text-primary disabled:opacity-30">←</button>
          <button onClick={() => go(1)} disabled={index >= max} aria-label="Next projects"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 text-xl text-white transition enabled:hover:border-primary enabled:hover:bg-primary enabled:hover:text-black disabled:opacity-30">→</button>
        </div>
      </div>
      <FadeUp delay={120} className="mt-4 max-w-2xl">
        <p className="text-[17px] leading-relaxed text-gray-400">
          A few tracking implementations I have delivered for ecommerce, education, SaaS and local
          service businesses. Client names are kept private.
        </p>
      </FadeUp>

      <div className="work-viewport mt-12 overflow-hidden">
        <div className="work-track flex gap-6"
          style={{ transform: `translateX(calc(-${index} * (50% + 12px)))` }}>
          {projects.map((p, i) => (
            <article key={p.id} className="work-card panel w-full shrink-0 overflow-hidden rounded-[32px] md:w-[calc(50%-12px)]">
              <div className="relative h-[300px] p-6" style={{ background: CARD_GRADIENTS[i % CARD_GRADIENTS.length] }}>
                <span className="outline-num font-display absolute left-6 top-4 text-[80px] font-extrabold leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-6 top-6 rounded-full bg-black/35 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/85">
                  {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-black/55 p-4 font-mono text-[12.5px] backdrop-blur-md">
                  {[
                    ["event", p.technologies[0] ? `${p.technologies[0].toLowerCase().replace(/[^a-z0-9]+/g, "_")}_event` : "conversion"],
                    ["client", p.category.split(",")[0].toLowerCase()],
                    ["status", "fired · deduplicated"],
                  ].map(([k, v]) => (
                    <p key={k} className="flex items-center justify-between gap-4 py-1 text-gray-300">
                      <span className="uppercase tracking-widest text-gray-500">{k}</span>
                      <span className="flex items-center gap-2 text-white">
                        {k === "status" && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />}{v}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
              <div className="p-7">
                <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-primary">{p.category}</p>
                <h3 className="mt-2.5 font-display text-[30px] font-bold leading-tight text-white">{p.title}</h3>
                <p className="mt-2.5 line-clamp-2 text-[15.5px] leading-relaxed text-gray-400">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span key={t} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] font-medium text-gray-300">{t}</span>
                  ))}
                </div>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary transition hover:gap-3.5">
                  View Case Study <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-8 hidden justify-center gap-2 md:flex" aria-hidden>
        {Array.from({ length: max + 1 }).map((_, i) => (
          <span key={i} className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-9 bg-primary" : "w-2 bg-white/20"}`} />
        ))}
      </div>
    </div>
  );
}

/* ---------- process timeline ---------- */
export function ProcessTimeline({ steps }: { steps: { title: string; description: string }[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const anchor = window.innerHeight * 0.62;
        setProgress(Math.min(1, Math.max(0, (anchor - r.top) / r.height)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="relative">
      <span className="absolute bottom-4 left-[27px] top-4 w-[2px] rounded bg-white/10" aria-hidden />
      <span className="absolute left-[27px] top-4 w-[2px] rounded bg-primary shadow-[0_0_14px_var(--primary,#c6f21e)]"
        style={{ height: `calc(${(progress * 100).toFixed(1)}% - 16px)`, maxHeight: "calc(100% - 32px)" }} aria-hidden />
      <ol>
        {steps.map((s, i) => {
          const active = progress >= (i + 0.35) / steps.length;
          return (
            <li key={s.title} className="relative flex gap-7 pb-[104px] last:pb-2 sm:gap-10">
              <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border font-display text-[15px] font-extrabold transition-all duration-500 ${
                active
                  ? "border-primary bg-primary text-black shadow-[0_0_28px_color-mix(in_srgb,var(--primary,#c6f21e)_55%,transparent)]"
                  : "border-white/20 bg-[#0a0d14] text-gray-400"
              }`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={`pt-1 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-45"}`}>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary">Step 0{i + 1}</p>
                <h3 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-none text-white">{s.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-gray-400">{s.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------- about visual: clear vs pixel-dot photo slider (v6) ----------
   Left of the lime divider = clear portrait ("CLEAR INSIGHT"),
   right = same portrait redrawn as a purple->lime pixel-dot matrix
   on canvas ("RAW DATA"). Divider sweeps 18%<->82% automatically
   (~7s each way, ease-in-out); pointer drag sets it manually and
   pauses the sweep for 4s. */
const SLIDER_MIN = 18;
const SLIDER_MAX = 82;
const SLIDER_MS = 7000;

export function AboutVisual({ photo, name, children }: { photo: string; name: string; children?: React.ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const samplesRef = useRef<{ cols: number; rows: number; data: Uint8ClampedArray } | null>(null);
  const [pixelFailed, setPixelFailed] = useState(false);
  const [ariaSplit, setAriaSplit] = useState(55);
  const [offset, setOffset] = useState(0);

  const splitRef = useRef(55);
  const directionRef = useRef(1);
  const startRef = useRef<number | null>(null);
  const pausedUntilRef = useRef(0);
  const draggingRef = useRef(false);

  const applySplit = (pct: number) => {
    splitRef.current = Math.min(96, Math.max(4, pct));
    ref.current?.style.setProperty("--split", `${splitRef.current}%`);
  };

  /* gentle parallax on the photo stack (divider/chips stay put) */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const centerDelta = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        setOffset(Math.max(-14, Math.min(14, -centerDelta * 26)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [ref]);

  /* pixel-dot matrix: sample the photo, redraw as dots */
  useEffect(() => {
    if (!photo) return;
    let cancelled = false;
    const drawDots = () => {
      const canvas = canvasRef.current;
      const s = samplesRef.current;
      if (!canvas || !s) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const displayH = (ref.current?.clientHeight || 560) * 0.92;
      const cell = Math.max(4, Math.round((displayH * dpr) / s.rows));
      canvas.width = s.cols * cell;
      canvas.height = s.rows * cell;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dark = [109, 40, 217]; // purple #6D28D9
      const bright = [198, 242, 30]; // lime #C6F21E
      for (let y = 0; y < s.rows; y++) {
        for (let x = 0; x < s.cols; x++) {
          const i = (y * s.cols + x) * 4;
          const a = s.data[i + 3];
          if (a <= 40) continue;
          const lum = (0.2126 * s.data[i] + 0.7152 * s.data[i + 1] + 0.0722 * s.data[i + 2]) / 255;
          const t = Math.pow(lum, 0.85);
          const r = Math.round(dark[0] + (bright[0] - dark[0]) * t);
          const g = Math.round(dark[1] + (bright[1] - dark[1]) * t);
          const b = Math.round(dark[2] + (bright[2] - dark[2]) * t);
          ctx.fillStyle = `rgba(${r},${g},${b},${(a / 255).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x * cell + cell / 2, y * cell + cell / 2, Math.max(0.6, (0.16 + 0.84 * t) * cell * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      try {
        const cols = 110;
        const rows = Math.max(1, Math.round((cols * img.naturalHeight) / img.naturalWidth));
        const off = document.createElement("canvas");
        off.width = cols;
        off.height = rows;
        const octx = off.getContext("2d", { willReadFrequently: true });
        if (!octx) throw new Error("no 2d context");
        octx.drawImage(img, 0, 0, cols, rows);
        samplesRef.current = { cols, rows, data: octx.getImageData(0, 0, cols, rows).data };
        drawDots();
      } catch {
        if (!cancelled) setPixelFailed(true);
      }
    };
    img.onerror = () => { if (!cancelled) setPixelFailed(true); };
    img.src = photo;
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(drawDots); });
    if (ref.current) ro.observe(ref.current);
    return () => { cancelled = true; ro.disconnect(); cancelAnimationFrame(raf); };
  }, [photo, ref]);

  /* auto sweep ping-pong; drag/keys pause it, phase resumes smoothly */
  useEffect(() => {
    if (!photo || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { applySplit(55); return; }
    let raf = 0;
    let last = performance.now();
    if (startRef.current === null) {
      // start phase so the sweep begins at the initial 55% split
      const p = Math.acos(1 - 2 * ((55 - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN))) / Math.PI;
      startRef.current = last - p * SLIDER_MS;
    }
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (draggingRef.current || now < pausedUntilRef.current) {
        if (startRef.current !== null) startRef.current += dt; // hold phase while paused
      } else if (startRef.current !== null) {
        const t = ((now - startRef.current) / SLIDER_MS) % 2;
        directionRef.current = t < 1 ? 1 : -1;
        const p = t < 1 ? t : 2 - t;
        const eased = (1 - Math.cos(p * Math.PI)) / 2;
        applySplit(SLIDER_MIN + (SLIDER_MAX - SLIDER_MIN) * eased);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photo, inView]);

  const splitFromClientX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    applySplit(((clientX - r.left) / r.width) * 100);
  };
  const resumePhaseFromSplit = () => {
    const clamped = Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, splitRef.current));
    const frac = (clamped - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN);
    const p = Math.acos(1 - 2 * frac) / Math.PI; // inverse ease-in-out sine
    const dir = clamped <= SLIDER_MIN ? 1 : clamped >= SLIDER_MAX ? -1 : directionRef.current;
    directionRef.current = dir;
    startRef.current = performance.now() - (dir > 0 ? p : 2 - p) * SLIDER_MS;
  };
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!photo) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    splitFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) splitFromClientX(e.clientX);
  };
  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setAriaSplit(Math.round(splitRef.current));
    resumePhaseFromSplit();
    pausedUntilRef.current = performance.now() + 4000;
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    applySplit(splitRef.current + (e.key === "ArrowRight" ? 4 : -4));
    setAriaSplit(Math.round(splitRef.current));
    resumePhaseFromSplit();
    pausedUntilRef.current = performance.now() + 4000;
  };

  const photoLayer =
    "absolute bottom-0 left-1/2 z-[2] h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom";

  return (
    <div ref={ref}
      className={`about-card about-slider panel relative h-[560px] touch-pan-y select-none overflow-hidden rounded-[28px] ${photo ? "cursor-ew-resize" : ""} ${inView ? "is-in" : ""}`}
      style={{
        background: "radial-gradient(circle at 50% 108%, color-mix(in srgb, var(--secondary,#6d28d9) 88%, white) 0%, var(--secondary,#6d28d9) 34%, #12082b 72%, #0a0d14 100%)",
      } as React.CSSProperties}
      role={photo ? "slider" : undefined}
      aria-label={photo ? "Photo comparison slider: clear insight versus raw data" : undefined}
      aria-valuemin={photo ? 0 : undefined}
      aria-valuemax={photo ? 100 : undefined}
      aria-valuenow={photo ? ariaSplit : undefined}
      tabIndex={photo ? 0 : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}>
      <div className="grid-bg absolute inset-0 opacity-80" aria-hidden />
      <div aria-hidden className="hero-disc-glow absolute bottom-[-24%] left-1/2 h-[72%] w-[86%] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle at 38% 30%, color-mix(in srgb, var(--secondary,#6d28d9) 92%, white), var(--secondary,#6d28d9) 55%, #170b33 100%)" }} />
      {photo ? (
        <>
          {/* ellipse pedestal rings at the base */}
          <svg aria-hidden viewBox="0 0 400 90" preserveAspectRatio="none"
            className="about-rings pointer-events-none absolute bottom-1 left-1/2 z-[1] h-[86px] w-[82%] -translate-x-1/2">
            <ellipse cx="200" cy="45" rx="196" ry="40" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.2" />
            <ellipse cx="200" cy="45" rx="158" ry="31" fill="none" stroke="color-mix(in srgb, var(--primary,#c6f21e) 42%, transparent)" strokeWidth="1.2" strokeDasharray="5 7" />
            <ellipse cx="200" cy="45" rx="116" ry="22" fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="1" />
          </svg>

          <div className="absolute inset-0" style={{ transform: `translateY(${offset.toFixed(1)}px)` }}>
            {/* bottom layer: pixel-dot matrix version (full width) */}
            {pixelFailed ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" aria-hidden draggable={false}
                  className={`${photoLayer} about-pixel-fallback-img`} />
                <div className="about-pixel-fallback-dots absolute inset-0 z-[3]" aria-hidden />
              </>
            ) : (
              <canvas ref={canvasRef} aria-hidden className={photoLayer} />
            )}
            {/* top layer: clear photo, clipped to the left of the divider */}
            <div className="about-slider-clear absolute inset-0 z-[4]" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt={name} draggable={false}
                className={`${photoLayer} drop-shadow-[0_28px_36px_rgba(0,0,0,.55)]`} />
            </div>
          </div>

          {/* divider line + handle */}
          <div aria-hidden className="about-slider-divider pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-primary shadow-[0_0_18px_var(--primary,#c6f21e)]">
            <span className="about-slider-handle absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-[15px] font-black leading-none text-black">
              ↔
            </span>
          </div>

          <span style={{ animationDelay: "0s" }}
            className="animate-bob-strong absolute left-5 top-5 z-30 rounded-full border border-white/45 bg-black/35 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
            CLEAR INSIGHT
          </span>
          <span style={{ animationDelay: "1.4s" }}
            className="animate-bob-strong absolute right-5 top-5 z-30 rounded-full border border-primary/70 bg-black/35 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
            RAW DATA
          </span>

          <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-2" aria-hidden>
            {["Tracking", "Analytics", "Growth"].map((label) => (
              <span key={label} className="glass-chip rounded-full px-4 py-2 text-[12.5px] font-semibold text-white">
                {label}
              </span>
            ))}
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-8">{children}</div>
      )}
    </div>
  );
}
