"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { MessageCircle, Send } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [piece, setPiece] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const valid = name.trim().length >= 2 && message.trim().length >= 5;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const text = encodeURIComponent(
      `Assalam-o-Alaikum, this is ${name.trim()}` +
        (phone.trim() ? ` (${phone.trim()})` : "") +
        (piece ? ` — interested in: ${piece}` : "") +
        `. ${message.trim()}`,
    );
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, "_blank");
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] tracking-[0.24em] text-gold uppercase">
            Your name *
          </span>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="border border-line bg-surface px-4 py-3 text-sm text-bone placeholder:text-bone-dim/60 focus:border-gold focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] tracking-[0.24em] text-gold uppercase">
            Phone / WhatsApp
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="03xx xxxxxxx"
            className="border border-line bg-surface px-4 py-3 text-sm text-bone placeholder:text-bone-dim/60 focus:border-gold focus:outline-none"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[0.24em] text-gold uppercase">
          Interested in
        </span>
        <select
          value={piece}
          onChange={(e) => setPiece(e.target.value)}
          className="cursor-pointer border border-line bg-surface px-4 py-3 text-sm text-bone focus:border-gold focus:outline-none"
        >
          <option value="">General inquiry</option>
          {PRODUCTS.map((p) => (
            <option key={p.slug} value={`${p.name} (${p.code})`}>
              {p.name} — {p.code}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[0.24em] text-gold uppercase">
          Message *
        </span>
        <textarea
          required
          minLength={5}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the room, the pieces you liked, or the timeline you have in mind…"
          className="scroll-thin resize-none border border-line bg-surface px-4 py-3 text-sm text-bone placeholder:text-bone-dim/60 focus:border-gold focus:outline-none"
        />
      </label>

      <button
        type="submit"
        disabled={!valid}
        className={`inline-flex items-center justify-center gap-3 px-8 py-4 font-mono text-xs tracking-[0.25em] uppercase transition-colors ${
          valid
            ? "bg-[#1e9e52] text-white hover:bg-[#178a45]"
            : "cursor-not-allowed bg-line text-bone-dim"
        }`}
      >
        <MessageCircle size={15} strokeWidth={1.75} aria-hidden />
        Send via WhatsApp
        <Send size={12} strokeWidth={1.75} aria-hidden />
      </button>

      {sent && (
        <p className="border border-gold/40 bg-gold/10 px-4 py-3 text-xs text-gold">
          WhatsApp opened in a new tab with your message pre-filled. If it
          didn&apos;t open, call us at {SITE.phone} — we answer within working
          hours.
        </p>
      )}

      <p className="text-xs text-bone-dim">
        Your message opens in WhatsApp pre-addressed to the studio — nothing
        is stored on this website. Prefer email? Write to{" "}
        <a href={`mailto:${SITE.email}`} className="text-gold underline-offset-4 hover:underline">
          {SITE.email}
        </a>
        .
      </p>
    </form>
  );
}
