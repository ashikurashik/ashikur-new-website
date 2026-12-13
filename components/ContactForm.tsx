"use client";
import { useState } from "react";

export default function ContactForm({ services = [] }: { services?: string[] }) {
  const [status, setStatus] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setStatus("");
    const fd = new FormData(e.currentTarget);
    const siteUrl = String(fd.get("siteUrl") || "").trim();
    const message = String(fd.get("message") || "").trim();
    // API payload unchanged (name/email/phone/subject/message + honeypot
    // "website"); the visible Website field travels as a message prefix.
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: "",
      subject: String(fd.get("subject") || "").trim(),
      message: siteUrl ? `Website: ${siteUrl}\n\n${message}` : message,
      website: String(fd.get("website") || ""),
    };
    const res = await fetch("/api/contact", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setOk(res.ok);
    setStatus(res.ok
      ? "Your message has been sent successfully! I will contact you soon."
      : (data.error || "Failed to send message. Please try again."));
    if (res.ok) (e.target as HTMLFormElement).reset();
    setBusy(false);
  }

  const input =
    "h-14 w-full rounded-[14px] border border-white/10 bg-black/45 px-5 text-[15.5px] text-white placeholder-gray-500 transition focus:border-primary focus:outline-none";
  const label = "mb-2.5 block text-[13px] font-semibold text-gray-300";
  const options = ["Free Tracking Audit", ...services, "Something else"];

  return (
    <form onSubmit={submit} className="space-y-5">
      {/* honeypot: bots fill "website"; humans never see it */}
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="cf-name">Full Name *</label>
          <input id="cf-name" name="name" required className={input} placeholder="Your name" />
        </div>
        <div>
          <label className={label} htmlFor="cf-email">Email Address *</label>
          <input id="cf-email" name="email" type="email" required className={input} placeholder="example@gmail.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="cf-site">Website</label>
          <input id="cf-site" name="siteUrl" className={input} placeholder="yourwebsite.com" />
        </div>
        <div>
          <label className={label} htmlFor="cf-service">Service Needed *</label>
          <select id="cf-service" name="subject" required defaultValue={options[0]} className={`${input} appearance-none`}>
            {options.map((o) => <option key={o} value={o} className="bg-[#0d1017]">{o}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="cf-message">Your Message *</label>
        <textarea id="cf-message" name="message" rows={5} required
          className="w-full rounded-[14px] border border-white/10 bg-black/45 px-5 py-4 text-[15.5px] text-white placeholder-gray-500 transition focus:border-primary focus:outline-none"
          placeholder="Tell me about your project — what do you want to measure, and what is not working?" />
      </div>
      <button disabled={busy}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-extrabold text-black transition hover:brightness-110 disabled:opacity-50">
        {busy ? "Sending..." : <>Send Message <span aria-hidden>→</span></>}
      </button>
      {status && <p className={`text-center text-sm ${ok ? "text-primary" : "text-red-400"}`}>{status}</p>}
    </form>
  );
}
