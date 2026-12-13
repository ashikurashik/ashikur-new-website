import { getCurrentDb } from "@/lib/contentServer";
import ContactForm from "@/components/ContactForm";
import {
  SiteHeader, LiveEventCard, RevealLine, FadeUp, StatementScrub, WorkSection, ProcessTimeline,
} from "@/components/HomeMotion";

// v4: close template/animation match (style only), ZiHaD content, admin-driven.
export const dynamic = "force-dynamic";
export const revalidate = 0;

const CONTAINER = "mx-auto w-full max-w-[1400px] px-6";
const SECTION = "py-[110px] lg:py-[140px]";

const MARQUEE = [
  ["Google Ads", "G", "#4285F4"], ["GA4", "4", "#F9AB00"], ["Tag Manager", "T", "#246FDB"],
  ["Meta CAPI", "M", "#0081FB"], ["Shopify", "S", "#95BF47"], ["WooCommerce", "W", "#7F54B3"],
  ["Looker Studio", "L", "#4285F4"],
] as const;

const PRINCIPLES = [
  "Every important action is defined, named and tracked on purpose.",
  "Google Ads, GA4 and Meta receive the same, deduplicated conversions.",
  "Bidding and reporting run on data you can trust.",
];

const PROCESS = [
  { title: "Audit", description: "Understand the current setup and tracking problems." },
  { title: "Plan", description: "Define what should be tracked and how." },
  { title: "Implement", description: "Configure the required tracking systems." },
  { title: "Test", description: "Verify every event and conversion." },
  { title: "Document", description: "Provide clear documentation and next steps." },
];

const VIDEOS = [
  { title: "Google Tag Manager Setup — Complete Beginner Guide", duration: "18:42", grad: "linear-gradient(135deg,#1d1440,#3b1d7a 60%,#0e5a4a)" },
  { title: "GA4 Ecommerce Tracking: view_item to purchase", duration: "24:10", grad: "linear-gradient(135deg,#0b3b36,#0e5a4a 60%,#14532d)" },
  { title: "Meta Conversion API with Deduplication, Explained", duration: "15:37", grad: "linear-gradient(135deg,#172554,#1d4ed8 55%,#4c1d95)" },
];

const BRAND_TILES: Record<string, { bg: string; fg: string; mark: string }> = {
  Fiverr: { bg: "#1DBF73", fg: "#fff", mark: "fi" },
  Upwork: { bg: "#14A800", fg: "#fff", mark: "Up" },
  YouTube: { bg: "#FF0000", fg: "#fff", mark: "▶" },
  LinkedIn: { bg: "#0A66C2", fg: "#fff", mark: "in" },
  Facebook: { bg: "#1877F2", fg: "#fff", mark: "f" },
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /></>),
  tag: (<><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.4" fill="currentColor" /></>),
  chart: (<><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></>),
  server: (<><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" strokeWidth="2.6" /></>),
  share: (<><circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></>),
  cart: (<><circle cx="9" cy="20" r="1.6" /><circle cx="17" cy="20" r="1.6" /><path d="M3 3h2l2.4 12.4a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.3L20.5 7H6" /></>),
};

function ServiceIcon({ icon }: { icon: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {SERVICE_ICONS[icon] || SERVICE_ICONS.target}
    </svg>
  );
}

function Glow({ className = "", color = "var(--secondary,#6d28d9)" }: { className?: string; color?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`}
      style={{ background: `color-mix(in srgb, ${color} 34%, transparent)` }} />
  );
}

/** Dashboard fallback until a real photo is uploaded in the admin panel. */
function TrackingPanel({ className = "" }: { className?: string }) {
  const rows = [["GA4 Configuration", "Fired"], ["Ads Conversion", "Fired"], ["Meta CAPI Event", "Sent"]] as const;
  return (
    <div className={`glass-chip rounded-[28px] p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-display text-[44px] font-extrabold leading-none text-white">Z<span className="text-primary">.</span></span>
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gray-400">
          <span className="pulse-dot h-2 w-2 rounded-full bg-primary" /> Live events
        </span>
      </div>
      <div className="mt-5 space-y-2.5 font-mono text-[13px]">
        {rows.map(([name, status]) => (
          <p key={name} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5">
            <span className="text-gray-400">{name}</span>
            <span className="flex items-center gap-1.5 font-bold text-primary"><span aria-hidden>✓</span>{status}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

export default async function Home() {
  const db = await getCurrentDb();
  const bySort = <T extends { sortOrder: number }>(arr: T[]) => [...arr].sort((a, b) => a.sortOrder - b.sortOrder);
  const visible = <T extends { visible?: boolean }>(arr: T[]) => arr.filter((x) => x.visible !== false);
  const services = bySort(visible(db.services));
  const socials = bySort(visible(db.socialLinks));
  const projects = bySort(db.projects.filter((p) => p.published !== false));
  const focus = (db.about.focusAreas || []).slice(0, 6);
  const checklist = bySort(db.whyHire).slice(0, 4);
  const youtube = socials.find((s) => s.platform.toLowerCase() === "youtube");
  const photo = db.profile.photo;

  return (
    <main id="home" className="relative overflow-x-clip" style={{ background: "var(--bg,#05070d)", color: "var(--text,#fff)" }}>
      <SiteHeader services={services.map((s) => s.title)} />

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <Glow className="-top-40 right-[6%] h-[520px] w-[520px]" />
        <Glow className="left-[-180px] top-64 h-[380px] w-[380px]" color="var(--primary,#c6f21e)" />
        <div className={`${CONTAINER} relative grid items-center gap-14 pb-16 pt-[150px] lg:min-h-[100svh] lg:grid-cols-[55%_45%] lg:gap-6 lg:pb-10`}>
          <div>
            <FadeUp><p className="eyebrow">{db.hero.badge}</p></FadeUp>
            <h1 className="mt-5 font-display text-[clamp(3rem,6.2vw,4.9rem)] font-extrabold leading-[1.0] text-white">
              <RevealLine delay={60}>I Make Your</RevealLine>
              <RevealLine delay={170}>Marketing Data</RevealLine>
              <RevealLine delay={290}>
                <span className="font-script text-[clamp(2.7rem,5.4vw,4.1rem)] font-normal leading-[1.15]">make sense.</span>
              </RevealLine>
            </h1>
            <FadeUp delay={420}>
              <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-gray-400">{db.hero.tagline}</p>
            </FadeUp>
            <FadeUp delay={520}>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className="flex h-14 items-center gap-2 rounded-full bg-primary px-7 font-bold text-black shadow-[0_16px_40px_color-mix(in_srgb,var(--primary,#c6f21e)_32%,transparent)] transition hover:-translate-y-0.5 hover:brightness-110">
                  Get a Free Tracking Audit <span aria-hidden>→</span>
                </a>
                <a href="#work" className="flex h-14 items-center rounded-full border border-white/20 px-7 font-semibold text-white transition hover:border-primary hover:text-primary">
                  View My Work
                </a>
              </div>
            </FadeUp>
            <FadeUp delay={620}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <span className="text-sm text-gray-500">Find me on</span>
                {socials.slice(0, 4).map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-2 pr-4 text-sm font-semibold text-gray-200 transition hover:border-primary/60 hover:text-primary">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold"
                      style={{ background: BRAND_TILES[s.platform]?.bg || "#222", color: BRAND_TILES[s.platform]?.fg || "#fff" }}>
                      {BRAND_TILES[s.platform]?.mark || s.platform[0]}
                    </span>
                    {s.platform}
                  </a>
                ))}
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={300} className="relative mx-auto w-full max-w-[520px]">
            <div className="relative mx-auto aspect-square w-full max-w-[470px]">
              <div className="orbit-ring animate-spin-slow absolute inset-0" aria-hidden />
              <div className="orbit-ellipse absolute inset-x-[-7%] top-1/2 h-[86%] -translate-y-1/2" aria-hidden />
              <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[0_40px_110px_rgba(0,0,0,.6)]"
                style={{ background: "radial-gradient(circle at 32% 24%, color-mix(in srgb, var(--secondary,#6d28d9) 88%, white), var(--secondary,#6d28d9) 52%, #170b33 100%)" }}>
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt={db.profile.name} className="h-full w-full scale-[1.06] object-cover object-top" />
                ) : (
                  <div className="flex h-full items-center justify-center p-8"><TrackingPanel className="w-full" /></div>
                )}
              </div>
              <div aria-hidden className="absolute bottom-[4%] left-1/2 h-10 w-[62%] -translate-x-1/2 rounded-[100%] bg-black/70 blur-xl" />
              {[
                ["GA4", "left-[-2%] top-[16%]", "0s"], ["Tag Manager", "right-[2%] top-[52%]", ".9s"],
                ["Meta CAPI", "bottom-[14%] left-[3%]", "1.7s"], ["Google Ads", "bottom-[2%] right-[16%]", ".45s"],
              ].map(([label, pos, delay]) => (
                <span key={label} style={{ animationDelay: delay }}
                  className={`glass-chip animate-bob absolute ${pos} z-10 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white`}>
                  <span className="h-2 w-2 rounded-full bg-primary" />{label}
                </span>
              ))}
              <div className="absolute -right-2 top-[-14px] z-20 sm:right-[-18px]">
                <LiveEventCard />
                <p className="mt-3 flex items-center justify-end gap-2 pr-1 text-[13px] font-medium text-gray-300">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" /> Available now
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <section className={`${CONTAINER} relative pb-4 pt-10`}>
        <FadeUp>
          <div className="panel relative rounded-3xl px-2 py-7">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0a0d14] px-5 py-2 text-[13px] font-semibold text-gray-300">
              Platforms I work with
            </span>
            <div className="marquee-wrap marquee-fade overflow-hidden">
              <div className="animate-marquee flex w-max items-center">
                {[...MARQUEE, ...MARQUEE].map(([name, mark, color], i) => (
                  <span key={i} className="flex items-center">
                    <span className="flex items-center gap-3.5 px-9">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white font-display text-lg font-extrabold" style={{ color }}>{mark}</span>
                      <span className="whitespace-nowrap text-[17px] font-semibold text-gray-100">{name}</span>
                    </span>
                    <span className="h-9 w-px bg-white/10" aria-hidden />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ---------- STATEMENT ---------- */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <StatementScrub text="Clicks are easy to measure. What happens after the click is where things get complicated — and where good tracking pays for itself." />
        <div className="mt-16 grid gap-12 lg:grid-cols-[32%_60%] lg:justify-between">
          <FadeUp>
            <p className="text-[17px] leading-relaxed text-gray-400">
              I help businesses set up accurate tracking systems so they can understand conversions,
              revenue and marketing performance — without guessing which numbers to believe.
            </p>
            <a href="#about" className="mt-7 inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:border-primary hover:text-primary">
              Learn More
            </a>
          </FadeUp>
          <div>
            {PRINCIPLES.map((p, i) => (
              <FadeUp key={p} delay={i * 110}>
                <div className="flex items-baseline gap-7 border-t border-white/10 py-7 last:border-b">
                  <span className="font-display text-[15px] font-extrabold text-primary">0{i + 1}</span>
                  <p className="font-display text-[clamp(1.35rem,2.6vw,1.875rem)] font-semibold leading-snug text-white">{p}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="relative overflow-hidden">
        <Glow className="left-[-160px] top-40 h-[420px] w-[420px]" />
        <div className={`${CONTAINER} ${SECTION} relative grid items-center gap-14 lg:grid-cols-[46%_54%]`}>
          <FadeUp>
            <div className="panel relative h-[560px] overflow-hidden rounded-[28px]">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt={db.profile.name} className="absolute inset-0 h-full w-full object-cover object-top" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-8"
                  style={{ background: "radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--secondary,#6d28d9) 70%, transparent), transparent 62%), #0a0d14" }}>
                  <TrackingPanel className="w-full max-w-[380px]" />
                </div>
              )}
              <div className="pixel-dissolve absolute inset-y-0 right-0 w-1/2" aria-hidden />
              <span className="glass-chip absolute left-5 top-5 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white">Clear insight</span>
              <span className="glass-chip absolute bottom-5 right-5 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-300">Raw data</span>
            </div>
          </FadeUp>
          <div>
            <p className="eyebrow">About me</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.625rem)] font-extrabold leading-[1.06] text-white">
              <RevealLine>I&rsquo;m {db.profile.name}. I Work Where</RevealLine>
              <RevealLine delay={110}>Advertising Meets</RevealLine>
              <RevealLine delay={220}><span className="font-script text-[clamp(2.2rem,4.2vw,3.3rem)] font-normal">data.</span></RevealLine>
            </h2>
            <FadeUp delay={200}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-gray-400">{db.about.text}</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {focus.map((f) => (
                  <span key={f} className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-gray-200 transition hover:border-primary/60 hover:text-primary">{f}</span>
                ))}
              </div>
              <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {checklist.map((c) => (
                  <li key={c.id} className="flex items-center gap-3 text-[15.5px] font-medium text-gray-200">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-extrabold text-black">✓</span>
                    {c.title}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#contact" className="flex h-14 items-center gap-2 rounded-full bg-primary px-7 font-bold text-black transition hover:-translate-y-0.5 hover:brightness-110">
                  Book a Call <span aria-hidden>→</span>
                </a>
                <a href="#services" className="flex h-14 items-center rounded-full border border-white/20 px-7 font-semibold text-white transition hover:border-primary hover:text-primary">
                  View My Services
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className={`${CONTAINER} ${SECTION}`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">What I do</p>
            <h2 className="mt-4 font-display text-[clamp(2.8rem,5.6vw,4.5rem)] font-extrabold leading-none text-white">
              <RevealLine>My Services</RevealLine>
            </h2>
          </div>
          <FadeUp className="flex max-w-md flex-col items-start gap-5 pb-1">
            <p className="text-[16.5px] leading-relaxed text-gray-400">
              Complete tracking solutions to help businesses get accurate data and better marketing results.
            </p>
            <a href="#contact" className="flex h-12 items-center rounded-full border border-white/20 px-6 font-semibold text-white transition hover:border-primary hover:text-primary">
              View All Services
            </a>
          </FadeUp>
        </div>
        <div className="mt-14">
          {services.map((s, i) => (
            <FadeUp key={s.id} delay={i * 60}>
              <article tabIndex={0} className="service-row group border-t border-white/10 px-3 py-8 outline-none last:border-b sm:px-5">
                <div className="flex items-center gap-5 sm:gap-8">
                  <span className="service-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-primary">
                    <ServiceIcon icon={s.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="service-title font-display text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-tight text-white">{s.title}</h3>
                    <p className="service-desc max-w-[640px] text-[15.5px] leading-relaxed text-gray-300">{s.description}</p>
                  </div>
                  <span className="hidden font-display text-sm font-bold text-gray-500 sm:block">0{i + 1}</span>
                  <span className="service-arrow flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-lg text-white" aria-hidden>↗</span>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work" className="relative overflow-hidden">
        <Glow className="right-[-180px] top-32 h-[460px] w-[460px]" />
        <div className={`${CONTAINER} ${SECTION} relative`}>
          <WorkSection projects={projects.map((p) => ({
            id: p.id, title: p.title, description: p.description, category: p.category, technologies: p.technologies,
          }))} />
        </div>
      </section>

      {/* ---------- PROFILES ---------- */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <p className="eyebrow">Profiles</p>
        <h2 className="mt-4 font-display text-[clamp(2.8rem,5.6vw,4.5rem)] font-extrabold leading-[1.02] text-white">
          <RevealLine>Where You Can</RevealLine>
          <RevealLine delay={110}><span className="font-script text-[clamp(2.5rem,5vw,4rem)] font-normal">find me.</span></RevealLine>
        </h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((s, i) => (
            <FadeUp key={s.id} delay={i * 70}>
              <a href={s.url} target="_blank" rel="noreferrer"
                className="profile-card panel relative flex h-[110px] items-center gap-5 rounded-3xl px-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-[17px] font-extrabold"
                  style={{ background: BRAND_TILES[s.platform]?.bg || "#1c2130", color: BRAND_TILES[s.platform]?.fg || "#fff" }}>
                  {BRAND_TILES[s.platform]?.mark || s.platform[0]}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-xl font-bold text-white">{s.platform}</span>
                  <span className="mt-0.5 block truncate text-sm text-gray-500">
                    {s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </span>
                </span>
                <span className="absolute right-5 top-5 text-gray-500" aria-hidden>↗</span>
              </a>
            </FadeUp>
          ))}
          <FadeUp delay={socials.length * 70}>
            <a href={`mailto:${db.profile.email}`}
              className="profile-card panel relative flex h-[110px] items-center gap-5 rounded-3xl px-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-display text-[17px] font-extrabold text-black">@</span>
              <span className="min-w-0">
                <span className="block font-display text-xl font-bold text-white">Email</span>
                <span className="mt-0.5 block truncate text-sm text-gray-500">{db.profile.email}</span>
              </span>
              <span className="absolute right-5 top-5 text-gray-500" aria-hidden>↗</span>
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ---------- YOUTUBE ---------- */}
      <section className={`${CONTAINER} pb-[110px] lg:pb-[140px]`}>
        <p className="eyebrow">YouTube</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.8rem,5.6vw,4.5rem)] font-extrabold leading-[1.02] text-white">
            <RevealLine>I Share What</RevealLine>
            <RevealLine delay={110}><span className="font-script text-[clamp(2.5rem,5vw,4rem)] font-normal">I learn.</span></RevealLine>
          </h2>
          <FadeUp className="flex max-w-md flex-col items-start gap-5 pb-1">
            <p className="text-[16.5px] leading-relaxed text-gray-400">
              Practical tutorials and insights about Google Ads, GTM, GA4, conversion tracking and analytics.
            </p>
            <a href={youtube?.url || "#contact"} target="_blank" rel="noreferrer"
              className="flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-black transition hover:brightness-110">
              Visit My YouTube Channel <span aria-hidden>→</span>
            </a>
          </FadeUp>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VIDEOS.map((v, i) => (
            <FadeUp key={v.title} delay={i * 100}>
              <a href={youtube?.url || "#contact"} target="_blank" rel="noreferrer" className="group block">
                <span className="relative block aspect-video overflow-hidden rounded-[24px] border border-white/10" style={{ background: v.grad }}>
                  <span className="grid-bg absolute inset-0 opacity-70" aria-hidden />
                  <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-xl text-black shadow-[0_16px_40px_rgba(0,0,0,.5)] transition group-hover:scale-110" aria-hidden>▶</span>
                  <span className="absolute bottom-4 right-4 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[12px] font-semibold text-white">{v.duration}</span>
                  <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/90">Tutorial</span>
                </span>
                <span className="mt-5 block font-display text-[21px] font-bold leading-snug text-white transition group-hover:text-primary">{v.title}</span>
              </a>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section id="process" className="relative overflow-hidden">
        <Glow className="left-[-180px] top-64 h-[440px] w-[440px]" color="var(--primary,#c6f21e)" />
        <div className={`${CONTAINER} ${SECTION} relative grid gap-16 lg:grid-cols-[38%_55%] lg:justify-between`}>
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="eyebrow">My process</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,4rem)] font-extrabold leading-[1.04] text-white">
              <RevealLine>How I Work</RevealLine>
              <RevealLine delay={110}>With <span className="font-script text-[clamp(2.3rem,4.4vw,3.5rem)] font-normal">clients.</span></RevealLine>
            </h2>
            <FadeUp delay={200}>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-gray-400">
                A simple and transparent process to get your tracking right — from the first audit
                to documentation your team can actually use.
              </p>
              <a href="#contact" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-7 font-bold text-black transition hover:-translate-y-0.5 hover:brightness-110">
                Start With an Audit <span aria-hidden>→</span>
              </a>
            </FadeUp>
          </div>
          <ProcessTimeline steps={PROCESS} />
        </div>
      </section>

      {/* ---------- BLOG ---------- */}
      <section id="blog" className={`${CONTAINER} ${SECTION}`}>
        <p className="eyebrow">Blog &amp; resources</p>
        <h2 className="mt-4 font-display text-[clamp(2.8rem,5.6vw,4.5rem)] font-extrabold leading-[1.02] text-white">
          <RevealLine>Blog &amp; <span className="font-script text-[clamp(2.5rem,5vw,4rem)] font-normal">resources</span></RevealLine>
        </h2>
        <FadeUp delay={140}>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-gray-400">
            Guides and notes on tracking, analytics and Google Ads.
          </p>
        </FadeUp>
        <FadeUp delay={220}>
          <div className="panel mt-12 flex min-h-[300px] flex-col items-center justify-center rounded-[32px] px-6 py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-2xl text-primary" aria-hidden>✎</span>
            <h3 className="mt-6 font-display text-[28px] font-bold text-white">New articles are on the way</h3>
            <p className="mt-2.5 max-w-md text-[15.5px] leading-relaxed text-gray-400">
              Until then, my tracking tutorials are on YouTube.
            </p>
            <a href={youtube?.url || "#contact"} target="_blank" rel="noreferrer"
              className="mt-7 flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-black transition hover:brightness-110">
              Watch on YouTube <span aria-hidden>→</span>
            </a>
          </div>
        </FadeUp>
      </section>

      {/* ---------- CTA ---------- */}
      <section className={`${CONTAINER} pb-[110px] lg:pb-[140px]`}>
        <FadeUp>
          <div className="panel relative overflow-hidden rounded-[40px] px-6 py-[104px] text-center">
            <div className="grid-bg absolute inset-0" aria-hidden />
            <Glow className="-top-32 left-[12%] h-[380px] w-[380px]" />
            <Glow className="-bottom-40 right-[8%] h-[380px] w-[380px]" color="var(--primary,#c6f21e)" />
            <div className="relative">
              <h2 className="mx-auto max-w-4xl font-display text-[clamp(2.6rem,5.4vw,4.25rem)] font-extrabold leading-[1.06] text-white">
                <RevealLine>Something Isn&rsquo;t Tracking?</RevealLine>
                <RevealLine delay={120}><span className="font-script text-[clamp(2.3rem,4.8vw,3.8rem)] font-normal">let&rsquo;s find out why.</span></RevealLine>
              </h2>
              <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-gray-400">
                Tell me what you&rsquo;re trying to measure and what&rsquo;s currently not working.
                I&rsquo;ll take a look and suggest the best way forward.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a href="#contact" className="flex h-14 items-center gap-2 rounded-full bg-primary px-8 font-bold text-black transition hover:-translate-y-0.5 hover:brightness-110">
                  Get a Free Tracking Audit <span aria-hidden>→</span>
                </a>
                <a href="#work" className="flex h-14 items-center rounded-full border border-white/20 px-8 font-semibold text-white transition hover:border-primary hover:text-primary">
                  View My Work
                </a>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className={`${CONTAINER} pb-[110px] lg:pb-[140px]`}>
        <div className="panel relative overflow-hidden rounded-[40px] p-7 sm:p-12 lg:p-16">
          <Glow className="-left-32 -top-32 h-[360px] w-[360px]" />
          <div className="relative grid gap-14 lg:grid-cols-[38%_1fr]">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-4 font-display text-[clamp(2.5rem,4.8vw,3.75rem)] font-extrabold leading-[1.05] text-white">
                <RevealLine>Let&rsquo;s Work</RevealLine>
                <RevealLine delay={110}><span className="font-script text-[clamp(2.2rem,4.2vw,3.3rem)] font-normal">together.</span></RevealLine>
              </h2>
              <FadeUp delay={200}>
                <p className="mt-6 max-w-sm text-[16.5px] leading-relaxed text-gray-400">
                  Tell me about your project and what you want to measure.
                  I&rsquo;ll get back to you as soon as possible.
                </p>
                <ul className="mt-9 space-y-4 text-[15.5px] text-gray-200">
                  <li className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-primary" aria-hidden>◎</span>
                    Based in {db.profile.location} · remote worldwide
                  </li>
                  <li className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-primary" aria-hidden>@</span>
                    <a href={`mailto:${db.profile.email}`} className="transition hover:text-primary">{db.profile.email}</a>
                  </li>
                </ul>
                <p className="mt-8 flex items-center gap-2.5 font-medium text-gray-200">
                  <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Available now. I reply within one business day.
                </p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary transition hover:gap-3.5">
                  Prefer a call? Book a time <span aria-hidden>→</span>
                </a>
              </FadeUp>
            </div>
            <FadeUp delay={160}>
              <ContactForm services={services.map((s) => s.title)} />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="relative overflow-hidden border-t border-white/[0.07]">
        <div className={`${CONTAINER} relative pt-20`}>
          <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-[28%_1fr_1fr_1fr_1.2fr]">
            <div>
              <a href="#home" className="font-display text-[30px] font-extrabold leading-none text-white">
                ZiHaD<span className="text-primary">.</span>
              </a>
              <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-gray-400">
                Google Ads &amp; Tracking Specialist. I help businesses build reliable tracking with
                Google Ads, GTM, GA4, Meta Conversion API and server-side tagging.
              </p>
            </div>
            <nav aria-label="Quick links">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-white">Quick Links</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-gray-400">
                {[["Home", "#home"], ["About", "#about"], ["Services", "#services"], ["Work", "#work"], ["Blog", "#blog"], ["Contact", "#contact"]].map(([label, href]) => (
                  <li key={label}><a href={href} className="transition hover:text-white">{label}</a></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-white">Services</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-gray-400">
                {services.map((s) => (
                  <li key={s.id}><a href="#services" className="transition hover:text-white">{s.title}</a></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Social links">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-white">Follow Me</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-gray-400">
                {socials.map((s) => (
                  <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer" className="transition hover:text-white">{s.platform}</a></li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-white">Book a Call</h3>
              <p className="mt-5 text-[15px] leading-relaxed text-gray-400">
                Let&rsquo;s talk through your setup and what you want to measure.
              </p>
              <a href="#contact" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-black transition hover:brightness-110">
                Book a Call <span aria-hidden>→</span>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] py-7 text-sm text-gray-500">
            <span>{db.settings.footerText}</span>
            <span>Based in {db.profile.location}</span>
          </div>
        </div>
        <div className="overflow-hidden" aria-hidden>
          <p className="giant-wordmark font-display font-extrabold">ZIHAD</p>
        </div>
      </footer>
    </main>
  );
}
