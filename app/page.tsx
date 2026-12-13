import { getCurrentDb } from "@/lib/contentServer";
import ContactForm from "@/components/ContactForm";

// New design (lime-black): homepage must reflect admin edits immediately.
export const dynamic = "force-dynamic";
export const revalidate = 0;

const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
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

export default async function Home() {
  const db = await getCurrentDb();
  const p = db.profile;
  const visible = <T extends { visible?: boolean }>(arr: T[]) => arr.filter((x) => x.visible !== false);
  const bySort = <T extends { sortOrder: number }>(arr: T[]) => [...arr].sort((a, b) => a.sortOrder - b.sortOrder);
  const services = bySort(visible(db.services));
  const skills = bySort(visible(db.skills));
  const exps = bySort(visible(db.experiences));
  const edus = bySort(visible(db.education));
  const projects = bySort(db.projects.filter((x) => x.published));
  const certs = bySort(visible(db.certifications));
  const tests = bySort(visible(db.testimonials));
  const socials = bySort(visible(db.socialLinks));
  const marquee = [...new Set([...db.about.focusAreas, ...skills.map((s) => s.name)])].slice(0, 18);
  const chips = ["MikroTik", "Windows Server", "Networking", "IT Support"];
  const chipPos = [
    "top-[6%] -left-2 sm:left-0",
    "top-[16%] -right-2 sm:right-0",
    "bottom-[24%] -left-3 sm:-left-4",
    "bottom-[8%] right-2 sm:right-6",
  ];
  const principles = [
    ["01", "Diagnose first", "I find the real cause before touching settings, so the same problem does not come back tomorrow."],
    ["02", "Fix the root cause", "Quick workarounds help today; a proper fix keeps teachers, officers and students working every day."],
    ["03", "Document everything", "Every change is noted down, so the next person — or future me — can understand the system fast."],
  ];
  const process = [
    ["Receive the request", "You explain the problem in plain words — by message, call or in person."],
    ["Diagnose", "I check the device, network and accounts to find where it actually broke."],
    ["Plan the fix", "The safest fix first, with downtime and risk kept as low as possible."],
    ["Implement & test", "Apply the change, then test with you until it works the way you need."],
    ["Document & follow up", "I note what changed and check back, so small issues stay small."],
  ];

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
            Ashikur<span className="text-primary">.</span>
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
              Let&apos;s Talk <span aria-hidden>↗</span>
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
              <h1 className="animate-rise animate-rise-1 font-display uppercase leading-[0.92] mt-6 text-[17vw] sm:text-8xl xl:text-[7.5rem]" style={{ color: "var(--text)" }}>
                I keep your
                <br />
                IT systems
                <br />
                <span className="font-script normal-case text-primary inline-block -rotate-2 text-[19vw] sm:text-9xl xl:text-[8.5rem]">running.</span>
              </h1>
              <p className="animate-rise animate-rise-2 mt-7 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--muted)" }}>
                {db.hero.tagline} Networking troubleshooting, Windows Server, MikroTik, VPN and
                device configuration — solved fast, right at your desk.
              </p>
              <div className="animate-rise animate-rise-3 mt-9 flex flex-wrap gap-3.5">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5" style={{ boxShadow: "0 14px 36px color-mix(in srgb, var(--primary) 35%, transparent)" }}>
                  Contact Me <span aria-hidden>↗</span>
                </a>
                {p.resumeUrl && (
                  <a href={p.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-bold transition hover:border-primary hover:text-primary">
                    Download Resume
                  </a>
                )}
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
                {p.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={p.name} className="absolute inset-[10%] h-[80%] w-[80%] rounded-full object-cover object-top" />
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
                  <p className="mt-1 font-mono text-[11px]" style={{ color: "var(--muted)" }}>IT support · Uttara University</p>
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
              A slow network stops a whole office.{" "}
              <span style={{ color: "var(--muted)" }}>My job is making sure</span>{" "}
              <span className="font-script normal-case text-primary inline-block -rotate-1 text-5xl sm:text-7xl lg:text-8xl">it never does.</span>
            </p>
            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <p className="leading-relaxed lg:col-span-5" style={{ color: "var(--muted)" }}>
                From a single PC that will not print to a campus network that must stay up during
                classes and exams — I look after the systems people depend on every day, and the
                people who depend on them.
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
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10" style={{ background: "var(--surface)" }}>
                <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
                <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-35 blur-3xl" style={{ background: "var(--secondary)" }} />
                {p.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={p.name} className="relative mx-auto aspect-[4/5] w-full object-cover object-top" />
                )}
                <span className="absolute bottom-5 left-5 rounded-full bg-primary px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">
                  {p.title.split("|")[0].trim()}
                </span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="About me" plain="IT support with a" script="human touch" />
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
              {db.about.stats.length > 0 && (
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {db.about.stats.map((s) => (
                    <div key={s.id} className="rounded-3xl border border-white/10 p-5" style={{ background: "var(--surface)" }}>
                      <p className="font-display text-4xl text-primary">{s.value}{s.suffix}</p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>{s.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="services" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Services" plain="What I" script="do best" />
              <p className="max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Hover a service to see more. These are the areas I handle every day at Uttara University.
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
              <SectionHeading eyebrow="Selected work" plain="Real projects." script="real systems." />
              <p className="max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Networks, servers and security setups I have designed, built and kept running.
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {projects.map((pr, i) => (
                <article key={pr.id} className="group overflow-hidden rounded-[2rem] border border-white/10 transition hover:border-primary/60" style={{ background: "var(--surface)" }}>
                  <div className="relative border-b border-white/10 p-5 font-mono text-xs" style={{ background: "color-mix(in srgb, var(--bg) 72%, transparent)" }}>
                    <div aria-hidden className="dot-grid absolute inset-0 opacity-40" />
                    <div className="relative space-y-2" style={{ color: "var(--muted)" }}>
                      <p className="flex justify-between"><span>$ system --check</span><span className="text-primary">● online</span></p>
                      <p className="flex justify-between"><span>category</span><span style={{ color: "var(--text)" }}>{pr.category || "IT Project"}</span></p>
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
                        {pr.liveUrl && <a href={pr.liveUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">View project ↗</a>}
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

        <section id="experience" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Career" plain="Experience &" script="education" />
              <div className="mt-12 space-y-5">
                {exps.map((e) => (
                  <article key={e.id} className="rounded-[1.75rem] border border-white/10 p-6 sm:p-8 transition hover:border-primary/50" style={{ background: "var(--surface)" }}>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display uppercase text-2xl sm:text-3xl" style={{ color: "var(--text)" }}>{e.jobTitle}</h3>
                      {e.isCurrent && <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black">Current</span>}
                    </div>
                    <p className="mt-1.5 font-bold text-primary">{e.company}</p>
                    <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>{e.description}</p>
                  </article>
                ))}
                {edus.map((e) => (
                  <article key={e.id} className="rounded-[1.75rem] border border-white/10 p-6 sm:p-8 transition hover:border-primary/50" style={{ background: "var(--surface)" }}>
                    <h3 className="font-display uppercase text-2xl sm:text-3xl" style={{ color: "var(--text)" }}>{e.degree}</h3>
                    <p className="mt-1.5 font-bold text-primary">{e.institution}{e.subject ? ` · ${e.subject}` : ""}</p>
                    <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>{e.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Skills" plain="Technical" script="toolkit" />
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
              {skills.length > 10 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.slice(10).map((s) => (
                    <span key={s.id} className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-bold">{s.name}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="certifications" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <SectionHeading eyebrow="Certifications" plain="Trained &" script="certified" />
            {certs.length === 0 ? (
              <p className="mt-10" style={{ color: "var(--muted)" }}>No certifications added yet.</p>
            ) : (
              <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {certs.map((c) => (
                  <article key={c.id} className="rounded-[1.75rem] border border-white/10 p-7 transition hover:border-primary/60 hover:-translate-y-1" style={{ background: "var(--surface)" }}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-xl font-black text-black">✓</span>
                    <h3 className="mt-5 text-xl font-extrabold leading-snug" style={{ color: "var(--text)" }}>{c.name}</h3>
                    <p className="mt-1.5 font-semibold text-primary">{c.organization}</p>
                    {c.issueDate && <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{c.issueDate}</p>}
                    {c.verifyUrl && <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-extrabold text-primary hover:underline">Verify certificate ↗</a>}
                  </article>
                ))}
              </div>
            )}
            {tests.length > 0 && (
              <>
                <div className="mt-24">
                  <SectionHeading eyebrow="Testimonials" plain="What people" script="say" />
                </div>
                <div className="mt-12 grid gap-6 md:grid-cols-2">
                  {tests.map((t) => (
                    <figure key={t.id} className="rounded-[1.75rem] border border-white/10 p-7 sm:p-9" style={{ background: "var(--surface)" }}>
                      <p className="text-primary tracking-[0.3em]" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(Math.max(0, Math.min(5, t.rating)))}</p>
                      <blockquote className="mt-4 text-lg leading-relaxed" style={{ color: "var(--text)" }}>&ldquo;{t.review}&rdquo;</blockquote>
                      <figcaption className="mt-6">
                        <p className="font-extrabold" style={{ color: "var(--text)" }}>{t.name}</p>
                        <p className="text-sm font-semibold text-primary">{t.designation}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        <section id="process" className="border-t border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <SectionHeading eyebrow="My process" plain="How I handle" script="support" />
                <p className="mt-6 max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
                  A simple, transparent process — so you always know what is happening with your
                  request, and when it will be solved.
                </p>
                <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5">
                  Start a request <span aria-hidden>↗</span>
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

        <section className="px-4 pb-24 sm:px-8 lg:pb-32">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-12 lg:py-24" style={{ background: "var(--surface)" }}>
            <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl" style={{ background: "var(--secondary)" }} />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{ background: "var(--primary)" }} />
            <div className="relative">
              <p className="font-display uppercase leading-[0.95] text-5xl sm:text-7xl" style={{ color: "var(--text)" }}>
                Something not working?
                <br />
                <span className="font-script normal-case text-primary inline-block -rotate-1 text-6xl sm:text-8xl">let&apos;s fix it.</span>
              </p>
              <p className="mx-auto mt-6 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
                Tell me what is broken — network, server, PC, printer or account — and I will
                suggest the best way forward.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-extrabold text-black transition hover:brightness-110 hover:-translate-y-0.5">
                  Contact Me <span aria-hidden>↗</span>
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
                Tell me about your problem or project. I will get back to you as soon as possible.
              </p>
              <ul className="mt-10 space-y-5">
                {[
                  ["◎", "Location", p.location],
                  ["✉", "Email", p.email],
                  ["☎", "Phone", p.phone],
                ].map(([icon, label, value]) => (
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
                    {p.available ? "Available now for IT support" : "Currently busy — leave a message"}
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
            <p className="font-display text-2xl uppercase" style={{ color: "var(--text)" }}>Ashikur<span className="text-primary">.</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {p.title}. Keeping networks, servers and users running smoothly.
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
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-primary">Get in touch</p>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Need IT support or a network fixed? Send a message and I will reply soon.
            </p>
            <a href="#contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-black transition hover:brightness-110">
              Let&apos;s Talk <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-sm" style={{ color: "var(--muted)" }}>
          <span>{db.settings.footerText}</span>
          <a href="#home" className="font-bold text-primary hover:underline">Back to top ↑</a>
        </div>
        <div aria-hidden className="giant-wordmark font-display text-center uppercase">Ashikur</div>
      </footer>
    </div>
  );
}
