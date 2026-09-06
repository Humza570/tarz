import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BracketFrame from "@/components/BracketFrame";
import Marquee from "@/components/Marquee";
import CTASection from "@/components/CTASection";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Tarz is a Lahore furniture studio drawing pieces with the precision of architecture. Our story, our craft process, and the numbers behind the workshop.",
};

const steps = [
  {
    n: "01",
    title: "Drawn",
    body: "Every piece begins on paper — elevation, plan and section, the way a building begins. Proportion is decided before material; nothing is styled at the machine.",
    image: "/images/site/craft-wood.jpg",
    alt: "Walnut grain with brass inlay",
  },
  {
    n: "02",
    title: "Joined",
    body: "Frames are cut from kiln-dried walnut and oak, then joined by hand — mortise and tenon, dovetails where drawers meet their fronts. Glue is a helper, not the structure.",
    image: "/images/site/craft-joinery.jpg",
    alt: "Craftsman joining wood by hand",
  },
  {
    n: "03",
    title: "Finished",
    body: "Surfaces are oiled or hardwaxed rather than thick-lacquered, so grain stays touchable and scratches repair at home. Brass is left unstained to earn its patina.",
    image: "/images/site/craft-finishing.jpg",
    alt: "Hand oil-finishing a walnut chair",
  },
];

const stats = [
  ["2016", "Studio founded"],
  ["20+", "Pieces in collection"],
  ["120+", "Rooms furnished"],
  ["5 yr", "Frame warranty"],
];

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pt-32 pb-16 md:px-10 md:pt-44">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          The Studio
        </p>
        <h1 className="max-w-3xl font-display text-4xl leading-[1.1] text-bone italic md:text-6xl">
          We draw furniture the way architects draw buildings.
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <p className="leading-relaxed text-bone-dim">
            Tarz opened in {SITE.established} in Lahore with one belief: a room
            deserves the same discipline as a facade. Load, line and proportion
            come first; warmth follows — from hand-worked walnut, honest brass,
            and cloth that softens with years of use rather than fighting
            them. Our name means style, and style, to us, is a matter of
            structure before ornament.
          </p>
          <p className="leading-relaxed text-bone-dim">
            Everything we sell is built to order in our own workshop — nothing
            is imported, nothing sits in a warehouse, and nothing leaves
            unfinished. Each piece carries a number in the studio ledger, a
            five-year structural warranty, and a price we publish up front,
            because furniture bought with trust is furniture kept for
            decades.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {stats.map(([a, b]) => (
            <div key={b} className="bg-ink p-6">
              <p className="font-display text-4xl text-gold italic">{a}</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
                {b}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Marquee />

      <section className="mx-auto w-full max-w-7xl px-6 py-28 md:px-10">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          The Process
        </p>
        <h2 className="mb-14 font-display text-4xl text-bone italic md:text-5xl">
          Three verbs, in order.
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <article key={s.n}>
              <BracketFrame className="block overflow-hidden">
                <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </BracketFrame>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-mono text-xs tracking-[0.2em] text-gold">
                  {s.n}
                </span>
                <h3 className="font-display text-2xl text-bone italic">
                  {s.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-bone-dim">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-28 md:px-10">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {[
            [
              "Honest materials",
              "Walnut, oak, brass, linen, travertine. If it can't age gracefully, it doesn't enter the workshop.",
            ],
            [
              "Published prices",
              "Every catalogue number carries its price in rupees — no bait lists, no showroom arithmetic.",
            ],
            [
              "Kept promises",
              "Lead times are quoted in weeks and kept; delivery and assembly in Lahore is on us.",
            ],
          ].map(([t, d]) => (
            <div key={t} className="bg-surface p-8">
              <h3 className="font-display text-2xl text-bone italic">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone-dim">{d}</p>
            </div>
          ))}
        </div>
        <Link
          href="/shop"
          className="mt-12 inline-flex w-fit items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4"
        >
          See the pieces this philosophy produces
          <span aria-hidden>→</span>
        </Link>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
