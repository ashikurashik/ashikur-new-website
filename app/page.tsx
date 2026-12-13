import { getCurrentDb } from "@/lib/contentServer";
import ContactForm from "@/components/ContactForm";

// ZiHaD design (lime-black, ppcbappi style): reflect admin edits immediately.
export const dynamic = "force-dynamic";
export const revalidate = 0;

const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Contact", "#contact"],
] as const;

const EVENT_ROWS = [
  ["GA4 Configuration", "Fired"],
  ["Ads Conversion", "Fired"],
  ["Meta CAPI Event", "Sent"],
] as const;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.28em] text-primary">
      <span className="inline-block h-2 w-2 rounded-full bg-primary pulse-dot" />
      {children}
    </p>
  );
}

function SectionHeading({ eyebrow, plain, script }: { eyebrow: string; plain: string; script: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display uppercase leading-[0.95] mt-4 text-5xl sm:text-6xl lg:text-7xl" style={{ color: "var(--text)" }}>
        {plain}{" "}
        <span className="font-script normal-case text-primary inline-block -rotate-2 text-6xl sm:text-7xl lg:text-8xl">{script}</span>
      </h2>
    </div>
  );
}

/** Stylish fallback until a real photo is uploaded in the admin panel. */
function TrackingPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative w-full rounded-[1.75rem] border border-white/15 shadow-2xl backdrop-blur-md ${compact ? "p-5" : "p-7"}`} style={{ background: "color-mix(in srgb, var(--bg) 82%, transparent)" }}>
      <div className="flex items-center justify-between">
        <span className="font-display text-5xl uppercase leading-none" style={{ color: "var(--text)" }}>
          Z<span className="text-primary">.</span>
        </span>
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>
          <span className="h-2 w-2 rounded-full bg-primary pulse-dot" /> Live events
        </span>
      </div>
      <div className="mt-5 space-y-2.5 font-mono text-xs sm:text-[13px]">
        {EVENT_ROWS.map(([name, status]) => (
          <p key={name} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 px-3.5 py-2.5" style={{ background: "color-mix(in srgb, var(--surface) 85%, transparent)" }}>
            <span style={{ color: "var(--muted)" }}>{name}</span>
            <span className="flex items-center gap-1.5 font-bold text-primary"><span aria-hidden>✓</span>{status}</span>
          </p>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px]" style={{ color: "var(--muted)" }}>
        GTM · GA4 · Google Ads · Meta CAPI
      </p>
    </div>
  );
}

export default async function Home() {
  const db = await getCurrentDb();
  const p = db.profile;
  const visible = <T extends { visible?: boolean }>(arr: T[]) => arr.filter((x) => x.visible !== false);
  const bySort = <T extends { sortOrder: number }>(arr: T[]) => [...arr].sort((a, b) => a.sortOrder - b.sortOrder);
  const services = bySort(visible(db.services));
  const skills = bySort(visible(db.skills));
  const projects = bySort(db.projects.filter((x) => x.published));
  const socials = bySort(visible(db.socialLinks));
  const marquee = [...new Set([...db.about.focusAreas, ...skills.map((s) => s.name)])].slice(0, 14);
  const chips = ["GA4", "GTM", "Meta CAPI", "Google Ads"];
  const chipPos = [
    "top-[6%] -left-2 sm:left-0",
    "top-[16%] -right-2 sm:right-0",
    "bottom-[24%] -left-3 sm:-left-4",
    "bottom-[8%] right-2 sm:right-6",
  ];
  const principles = [
    ["01", "Defined on purpose", "Every important action on your site is defined, named and tracked on purpose — nothing important is left to chance."],
    ["02", "One source of truth", "Google Ads, GA4 and Meta receive the same, deduplicated conversions, so every platform tells the same story."],
    ["03", "Data you can trust", "Bidding and reporting run on numbers that match reality, so budget decisions stop being guesses."],
  ];
  const process = [
    ["Audit", "Understand your current setup and where tracking is breaking or missing."],
    ["Plan", "Define exactly what should be tracked, where, and with what values."],
    ["Implement", "Configure GTM, GA4, Google Ads and Meta tracking to the plan."],
    ["Test", "Verify every event and conversion end to end before it goes live."],
    ["Document", "Clear documentation and next steps, so you own your setup."],
  ];
  const contactRows = [
    ["◎", "Location", p.location],
    ["✉", "Email", p.email],
    ["☎", "Phone", p.phone],
  ].filter(([, , value]) => value);

  return (
    <div className="relative min-h-screen overflow-x-clip" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <header className="fixed inset-x-3 top-3 sm:inset-x-6 sm:top-5 z-50">
        <div
          className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 rounded-full border px-4 py-2.5 backdrop-blur-xl sm:px-6"
          style={{
            background: "color-mix(in srgb, var(--bg) 72%, transparent)",
            borderColor: "color-mix(in srgb, var(--primary) 35%, transparent)",
            boxShadow: "0 18px 50px rgba(0,0,0,.45)",
          }}
        >
          <a href="#home" className="font-display text-xl uppercase tracking-wide shrink-0" style={{ color: "var(--text)" }}>
            ZiHaD<span className="text-primary">.</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 p-1">
            {NAV.map(([label, href], i) => (
              <a
                key={href}
                href={href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:text-primary ${i === 0 ? "bg-primary text-black hover:text-black" : ""}`}
                style={i === 0 ? undefined : { color: "var(--muted)" }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5">
              Get a Free Audit <span aria-hidden>↗</span>
            </a>
            <details className="relative lg:hidden">
              <summary className="cursor-pointer list-none rounded-full border border-white/15 px-4 py-2.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
                Menu ☰
              </summary>
              <div className="absolute right-0 top-[calc(100%+10px)] w-52 rounded-3xl border border-white/10 p-2 shadow-2xl" style={{ background: "var(--surface)" }}>
                {NAV.map(([label, href]) => (
                  <a key={href} href={href} className="block rounded-2xl px-4 py-2.5 text-sm font-semibold hover:bg-white/5 hover:text-primary">
                    {label}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="relative dot-grid px-4 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
          <div aria-hidden className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full opacity-30 blur-3xl" style={{ background: "var(--secondary)" }} />
          <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full opacity-15 blur-3xl" style={{ background: "var(--primary)" }} />
          <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="animate-rise"><Eyebrow>{db.hero.badge}</Eyebrow></div>
              <h1 className="animate-rise animate-rise-1 font-display uppercase leading-[0.92] mt-6 text-[15vw] sm:text-8xl xl:text-[7rem]" style={{ color: "var(--text)" }}>
                I make your
                <br />
                marketing data
                <br />
                <span className="font-script normal-case text-primary inline-block -rotate-2 text-[17vw] sm:text-9xl xl:text-[8rem]">make sense.</span>
              </h1>
              <p className="animate-rise animate-rise-2 mt-7 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--muted)" }}>
                {db.hero.tagline}
              </p>
              <div className="animate-rise animate-rise-3 mt-9 flex flex-wrap gap-3.5">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5" style={{ boxShadow: "0 14px 36px color-mix(in srgb, var(--primary) 35%, transparent)" }}>
                  Get a Free Tracking Audit <span aria-hidden>↗</span>
                </a>
                <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-bold transition hover:border-primary hover:text-primary">
                  View My Work
                </a>
              </div>
              {socials.length > 0 && (
                <div className="animate-rise animate-rise-3 mt-9 flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: "var(--muted)" }}>Find me on</span>
                  {socials.map((s) => (
                    <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold transition hover:border-primary hover:text-primary">
                      {s.platform}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="relative lg:col-span-5 animate-rise animate-rise-2">
              <div className="relative mx-auto aspect-square max-w-[520px]">
                <div aria-hidden className="orbit-ring absolute inset-0" />
                <div aria-hidden className="orbit-ellipse absolute inset-[-4%]" />
                <div aria-hidden className="absolute inset-[7%] rounded-full opacity-80" style={{ background: "radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--secondary) 85%, white), var(--secondary) 58%, color-mix(in srgb, var(--secondary) 55%, black))" }} />
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={p.name} className="absolute inset-[10%] h-[80%] w-[80%] rounded-full object-cover object-top" />
                ) : (
                  <div className="absolute inset-[13%] flex items-center">
                    <TrackingPanel compact />
                  </div>
                )}
                {chips.map((chip, i) => (
                  <span
                    key={chip}
                    className={`animate-floaty absolute z-10 rounded-full border border-white/15 px-4 py-2 text-xs font-extrabold shadow-xl backdrop-blur-md sm:text-sm ${chipPos[i]}`}
                    style={{ background: "color-mix(in srgb, var(--surface) 82%, transparent)", color: "var(--text)", animationDelay: `${i * 0.7}s` }}
                  >
                    <span className="mr-1.5 text-primary">●</span>
                    {chip}
                  </span>
                ))}
                <div className="absolute -right-1 top-0 z-10 rounded-2xl border border-white/10 px-4 py-3 shadow-2xl backdrop-blur-md sm:right-2" style={{ background: "color-mix(in srgb, var(--surface) 88%, transparent)" }}>
                  <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest">
                    <span className="h-2 w-2 rounded-full bg-primary pulse-dot" /> {p.available ? "Available now" : "Currently busy"}
                  </p>
                  <p className="mt-1 font-mono text-[11px]" style={{ color: "var(--muted)" }}>Remote · Worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {marquee.length > 0 && (
          <section aria-label="Tools and platforms" className="overflow-hidden border-y border-white/10 py-5">
            <div className="animate-marquee flex w-max items-center gap-10 pr-10">
              {[...marquee, ...marquee].map((item, i) => (
                <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap font-display text-xl uppercase tracking-wide" style={{ color: "var(--muted)" }}>
                  {item} <span className="text-primary text-sm">✦</span>
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <p className="font-display uppercase leading-[1.02] text-4xl sm:text-6xl lg:text-7xl max-w-5xl" style={{ color: "var(--text)" }}>
              Clicks are easy to measure.{" "}
              <span style={{ color: "var(--muted)" }}>What happens after the click is where things</span>{" "}
              <span className="font-script normal-case text-primary inline-block -rotate-1 text-5xl sm:text-7xl lg:text-8xl">get complicated.</span>
            </p>
            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <p className="leading-relaxed lg:col-span-5" style={{ color: "var(--muted)" }}>
                I help businesses set up accurate tracking systems so they can understand
                conversions, revenue and marketing performance — and spend their ad budget with
                confidence.{" "}
                <a href="#about" className="font-bold text-primary hover:underline">Learn more →</a>
              </p>
              <div className="grid gap-0 sm:grid-cols-3 lg:col-span-7">
                {principles.map(([num, title, text]) => (
                  <div key={num} className="border-t border-white/10 py-6 sm:border-l sm:border-t-0 sm:px-6 sm:py-2 sm:first:border-l-0 sm:first:pl-0">
                    <p className="font-mono text-sm font-bold text-primary">{num}</p>
                    <h3 className="mt-2 font-extrabold" style={{ color: "var(--text)" }}>{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 p-6 sm:p-8" style={{ background: "var(--surface)" }}>
                <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
                <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-35 blur-3xl" style={{ background: "var(--secondary)" }} />
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={p.name} className="relative mx-auto aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top" />
                ) : (
                  <div className="relative py-10">
                    <TrackingPanel />
                  </div>
                )}
                <span className="relative mt-6 inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">
                  {p.title}
                </span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="About me" plain="I'm ZiHaD. I work where advertising" script="meets data" />
              <p className="mt-7 max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>{db.about.text}</p>
              {p.objective && <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>{p.objective}</p>}
              <div className="mt-7 flex flex-wrap gap-2">
                {db.about.focusAreas.slice(0, 12).map((f) => (
                  <span key={f} className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-bold transition hover:border-primary hover:text-primary">{f}</span>
                ))}
              </div>
              <ul className="mt-8 space-y-3">
                {db.whyHire.slice(0, 4).map((w) => (
                  <li key={w.id} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-black text-black">✓</span>
                    <span style={{ color: "var(--muted)" }}>
                      <strong style={{ color: "var(--text)" }}>{w.title}.</strong> {w.description}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5">
                  Book a Call <span aria-hidden>↗</span>
                </a>
                <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-bold transition hover:border-primary hover:text-primary">
                  See Services
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Services" plain="Tracking that" script="tells the truth" />
              <p className="max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Hover a service to see what is included. Every setup is tested end to end and
                documented before handover.
              </p>
            </div>
            <div className="mt-14 border-t border-white/10">
              {services.map((s, i) => (
                <article key={s.id} tabIndex={0} className="service-row group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-white/10 px-3 py-7 outline-none sm:gap-8 sm:px-6 sm:py-9">
                  <span className="service-muted font-mono text-sm font-bold text-primary pt-2">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="font-display uppercase leading-none text-3xl sm:text-5xl">{s.title}</h3>
                    <p className="service-desc service-muted max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>{s.description}</p>
                  </div>
                  <span className="service-arrow flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-lg font-bold" aria-hidden>→</span>
                </article>
              ))}
              {services.length === 0 && <p className="py-10" style={{ color: "var(--muted)" }}>No services added yet.</p>}
            </div>
          </div>
        </section>

        <section id="work" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Selected work" plain="Real projects." script="real implementations." />
              <p className="max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                A few tracking implementations I have delivered. Client names are kept private.
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {projects.map((pr, i) => (
                <article key={pr.id} className="group overflow-hidden rounded-[2rem] border border-white/10 transition hover:border-primary/60" style={{ background: "var(--surface)" }}>
                  <div className="relative border-b border-white/10 p-5 font-mono text-xs" style={{ background: "color-mix(in srgb, var(--bg) 72%, transparent)" }}>
                    <div aria-hidden className="dot-grid absolute inset-0 opacity-40" />
                    <div className="relative space-y-2" style={{ color: "var(--muted)" }}>
                      <p className="flex justify-between"><span>event · purchase</span><span className="text-primary">● fired</span></p>
                      <p className="flex justify-between"><span>client</span><span style={{ color: "var(--text)" }}>{pr.category}</span></p>
                      <p className="flex justify-between"><span>project</span><span style={{ color: "var(--text)" }}>{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></p>
                      <p className="flex justify-between"><span>status</span><span className="rounded-full bg-primary px-2.5 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-wider text-black">Delivered</span></p>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">{pr.category}</p>
                    <h3 className="font-display uppercase leading-tight mt-3 text-3xl sm:text-4xl" style={{ color: "var(--text)" }}>{pr.title}</h3>
                    <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>{pr.description}</p>
                    {pr.technologies?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {pr.technologies.map((t) => (
                          <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold">{t}</span>
                        ))}
                      </div>
                    )}
                    {(pr.liveUrl || pr.githubUrl) && (
                      <div className="mt-6 flex gap-5 text-sm font-extrabold">
                        {pr.liveUrl && <a href={pr.liveUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">View case study ↗</a>}
                        {pr.githubUrl && <a href={pr.githubUrl} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">GitHub ↗</a>}
                      </div>
                    )}
                  </div>
                </article>
              ))}
              {projects.length === 0 && <p style={{ color: "var(--muted)" }}>No projects added yet.</p>}
            </div>
          </div>
        </section>

        <section id="skills" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Profiles" plain="Find me" script="online" />
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {socials.map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-[1.5rem] border border-white/10 p-5 transition hover:border-primary/60" style={{ background: "var(--surface)" }}>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-display text-lg uppercase text-black">
                      {s.platform.slice(0, 1)}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-extrabold" style={{ color: "var(--text)" }}>{s.platform}</span>
                      <span className="block truncate text-sm" style={{ color: "var(--muted)" }}>ZiHaD · {s.platform}</span>
                    </span>
                    <span className="ml-auto font-bold text-primary" aria-hidden>↗</span>
                  </a>
                ))}
              </div>
              <div className="mt-10 rounded-[1.75rem] border border-white/10 p-7 sm:p-9" style={{ background: "var(--surface)" }}>
                <Eyebrow>YouTube</Eyebrow>
                <h3 className="font-display uppercase leading-tight mt-3 text-3xl sm:text-4xl" style={{ color: "var(--text)" }}>
                  I share what <span className="font-script normal-case text-primary">I learn</span>
                </h3>
                <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>
                  Practical tutorials and insights about Google Ads, GTM, GA4, conversion tracking
                  and analytics.
                </p>
                <a href={socials.find((s) => s.platform === "YouTube")?.url || "#contact"} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-black transition hover:brightness-110">
                  Visit My YouTube Channel <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Skills" plain="Tracking" script="toolkit" />
              <div className="mt-12 space-y-3">
                {skills.slice(0, 10).map((s) => (
                  <div key={s.id} className="rounded-3xl border border-white/10 p-5" style={{ background: "var(--surface)" }}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-extrabold" style={{ color: "var(--text)" }}>{s.name}</p>
                      <p className="font-mono text-sm font-bold text-primary">{s.percentage}%</p>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, s.percentage))}%` }} />
                    </div>
                    {s.category && <p className="mt-2 text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>{s.category}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <SectionHeading eyebrow="My process" plain="How I work" script="with clients" />
                <p className="mt-6 max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
                  A simple and transparent process to get your tracking right.
                </p>
                <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5">
                  Get a Free Tracking Audit <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
            <div className="relative lg:col-span-7">
              <div aria-hidden className="absolute bottom-4 left-[27px] top-4 w-px bg-white/10" />
              <div aria-hidden className="absolute left-[27px] top-4 h-2/3 w-px bg-primary" style={{ boxShadow: "0 0 18px var(--primary)" }} />
              <ol className="space-y-2">
                {process.map(([title, text], i) => (
                  <li key={title} className="relative flex gap-6 border-b border-white/10 py-8 last:border-b-0">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-black" style={i === 0 ? { background: "var(--primary)", color: "#000", borderColor: "var(--primary)" } : { background: "var(--surface)", color: "var(--primary)", borderColor: "color-mix(in srgb, var(--primary) 45%, transparent)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-display uppercase leading-none text-3xl sm:text-4xl" style={{ color: "var(--text)" }}>{title}</h3>
                      <p className="mt-2.5 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="blog" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Blog & resources" plain="Guides &" script="notes" />
              <p className="max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Guides and notes on tracking, analytics and Google Ads.
              </p>
            </div>
            <div className="mt-14 rounded-[2rem] border border-dashed border-white/15 px-6 py-16 text-center" style={{ background: "var(--surface)" }}>
              <p className="font-display uppercase text-3xl sm:text-4xl" style={{ color: "var(--text)" }}>
                New articles are <span className="font-script normal-case text-primary">on the way</span>
              </p>
              <p className="mx-auto mt-4 max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
                Until then, my tracking tutorials are on YouTube.
              </p>
              <a href={socials.find((s) => s.platform === "YouTube")?.url || "#contact"} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-black transition hover:brightness-110">
                Watch on YouTube <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-8 lg:pb-32">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-12 lg:py-24" style={{ background: "var(--surface)" }}>
            <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl" style={{ background: "var(--secondary)" }} />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{ background: "var(--primary)" }} />
            <div className="relative">
              <p className="font-display uppercase leading-[0.95] text-5xl sm:text-7xl" style={{ color: "var(--text)" }}>
                Something isn&apos;t tracking?
                <br />
                <span className="font-script normal-case text-primary inline-block -rotate-1 text-6xl sm:text-8xl">let&apos;s find out why.</span>
              </p>
              <p className="mx-auto mt-6 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
                Tell me what you are trying to measure and what is currently not working. I will
                take a look and suggest the best way forward.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5">
                  Get a Free Tracking Audit <span aria-hidden>↗</span>
                </a>
                <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-primary hover:text-primary">
                  See My Work
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Contact" plain="Let's work" script="together" />
              <p className="mt-6 max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
                Tell me about your project and what you want to measure. I reply personally within
                one business day.
              </p>
              <ul className="mt-10 space-y-5">
                {contactRows.map(([icon, label, value]) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 font-bold text-primary" style={{ background: "var(--surface)" }}>{icon}</span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.22em]" style={{ color: "var(--muted)" }}>{label}</span>
                      <span className="mt-0.5 block font-bold break-all" style={{ color: "var(--text)" }}>{value}</span>
                    </span>
                  </li>
                ))}
                <li className="flex items-center gap-3 pt-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary pulse-dot" />
                  <span className="font-semibold" style={{ color: "var(--muted)" }}>
                    {p.available ? "Available for remote work worldwide" : "Currently busy — leave a message"}
                  </span>
                </li>
              </ul>
              {socials.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2.5">
                  {socials.map((s) => (
                    <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold transition hover:border-primary hover:text-primary">
                      {s.platform} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-white/10 p-6 sm:p-10" style={{ background: "var(--surface)" }}>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden border-t border-white/10 px-4 pt-16 sm:px-8">
        <div className="mx-auto grid max-w-[1400px] gap-10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl uppercase" style={{ color: "var(--text)" }}>ZiHaD<span className="text-primary">.</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {p.title}. Reliable Google Ads, GTM, GA4 and server-side tracking — based in
              Bangladesh, working worldwide.
            </p>
          </div>
          <nav aria-label="Quick links">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-primary">Quick links</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map(([label, href]) => (
                <li key={href}><a href={href} className="font-semibold transition hover:text-primary" style={{ color: "var(--muted)" }}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-primary">Services</p>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}><a href="#services" className="font-semibold transition hover:text-primary" style={{ color: "var(--muted)" }}>{s.title}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-primary">Book a call</p>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Prefer a call? Tell me what you want to measure and we will find a time.
            </p>
            <a href="#contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-black transition hover:brightness-110">
              Book a Call <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-sm" style={{ color: "var(--muted)" }}>
          <span>{db.settings.footerText}</span>
          <a href="#home" className="font-bold text-primary hover:underline">Back to top ↑</a>
        </div>
        <div aria-hidden className="giant-wordmark font-display text-center uppercase">ZiHaD</div>
      </footer>
    </div>
  );
}
