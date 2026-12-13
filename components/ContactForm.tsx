"use client";
import { useState } from "react";
export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setStatus("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
    const data = await res.json().catch(() => ({}));
    setStatus(res.ok ? "Your message has been sent successfully! I will contact you soon." : (data.error || "Failed to send message. Please try again."));
    if (res.ok) (e.target as HTMLFormElement).reset();
    setBusy(false);
  }
  const input = "w-full px-5 py-3.5 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition";
  return (
    <form onSubmit={submit} className="space-y-6">
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div><label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Your Name *</label><input name="name" required className={input} placeholder="Your name" /></div>
      <div className="grid sm:grid-cols-2 gap-6">
        <div><label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Phone</label><input name="phone" className={input} placeholder="Your phone (optional)" /></div>
        <div><label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Email Address *</label><input name="email" type="email" required className={input} placeholder="example@gmail.com" /></div>
      </div>
      <div><label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Service Needed</label><input name="subject" className={input} placeholder="Service needed — e.g. GA4 + GTM setup" /></div>
      <div><label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Your Message *</label><textarea name="message" rows={5} required className={input} placeholder="Tell me about your project — what do you want to measure, and what is not working?" /></div>
      <button disabled={busy} className="w-full py-4 rounded-full bg-primary text-black font-extrabold text-base hover:brightness-110 hover:-translate-y-0.5 transition disabled:opacity-50">{busy ? "Sending..." : "Send Message →"}</button>
      {status && <p className="text-sm text-center text-accent">{status}</p>}
    </form>
  );
}
