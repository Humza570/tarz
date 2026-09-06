import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BracketFrame from "@/components/BracketFrame";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit the Tarz studio in Lahore, or send an inquiry — we answer within 48 hours, and every reply comes from a person.",
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pt-32 pb-24 md:px-10 md:pt-44">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          Contact
        </p>
        <h1 className="max-w-2xl font-display text-4xl text-bone italic md:text-6xl">
          Talk to the people who build it.
        </h1>
        <p className="mt-6 max-w-xl text-bone-dim">
          Every inquiry is answered by the studio — usually within 48 hours,
          always by a person. Visit the workshop to touch the materials
          before you decide; the kettle is usually on.
        </p>

        <div className="mt-16 grid gap-14 lg:grid-cols-[2fr_3fr]">
          {/* info panel */}
          <div className="flex flex-col gap-8">
            <div className="grid gap-px border border-line bg-line">
              {[
                { icon: MapPin, label: "Studio", value: SITE.address },
                { icon: Phone, label: "Phone", value: SITE.phone },
                { icon: Mail, label: "Email", value: SITE.email },
                { icon: Clock, label: "Hours", value: SITE.hours },
              ].map((r) => (
                <div key={r.label} className="flex items-start gap-4 bg-surface p-5">
                  <r.icon size={16} strokeWidth={1.5} className="mt-0.5 text-gold" aria-hidden />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase">
                      {r.label}
                    </p>
                    <p className="mt-1.5 text-sm text-bone">{r.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                "Assalam-o-Alaikum! I'd like to plan a visit to the Tarz studio.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1e9e52] px-6 py-4 font-mono text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[#178a45]"
            >
              <MessageCircle size={15} strokeWidth={1.75} aria-hidden />
              WhatsApp the studio
            </a>

            {/* stylised map */}
            <BracketFrame className="block">
              <div className="relative aspect-video w-full overflow-hidden bg-surface">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--c-line) 1px, transparent 1px), linear-gradient(90deg, var(--c-line) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                  aria-hidden
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <MapPin size={28} strokeWidth={1.25} className="mx-auto text-gold" aria-hidden />
                  <p className="mt-3 font-mono text-[10px] tracking-[0.25em] text-bone-dim uppercase">
                    Tarz Studio · Gulberg III
                  </p>
                </div>
                <p className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.2em] text-bone-dim/70 uppercase">
                  Interactive map on the client build
                </p>
              </div>
            </BracketFrame>
          </div>

          {/* form panel */}
          <div className="border border-line bg-surface p-8 md:p-10">
            <h2 className="font-display text-3xl text-bone italic">
              Start an inquiry.
            </h2>
            <p className="mt-3 mb-8 text-sm text-bone-dim">
              Tell us the room and the pieces you have in mind — we&apos;ll
              reply with availability, fabric options and a firm price.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
