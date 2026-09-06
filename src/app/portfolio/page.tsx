import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BracketFrame from "@/components/BracketFrame";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Rooms and residences furnished by Tarz — selected projects from Lahore and Islamabad.",
};

const projects = [
  {
    name: "Kinari Residence",
    meta: "Lahore · Full home · 22 pieces",
    year: "2025",
    image: "/images/site/p1.jpg",
    blurb:
      "A family home in Model Town furnished top to bottom — Celeste beds upstairs, the Meridian sectional anchoring the living room, and a black-oak Bastion under the stairs.",
  },
  {
    name: "The Screen House",
    meta: "Lahore · Living & lounge",
    year: "2025",
    image: "/images/site/p2.jpg",
    blurb:
      "Carved wooden screens and low seating in warm lamplight — an evening house built around conversation, with Kyoto chairs pulled wherever the light lands.",
  },
  {
    name: "Villa Verta",
    meta: "Islamabad · Double-height living",
    year: "2024",
    image: "/images/site/p3.jpg",
    blurb:
      "A double-height living volume that needed furniture with posture — the Atlas table and Grange shelving hold the ground floor while Halo lamps warm the verticals.",
  },
  {
    name: "Meridian Suite",
    meta: "Lahore · Master bedroom",
    year: "2024",
    image: "/images/site/p4.jpg",
    blurb:
      "A boutique-hotel bedroom with layered lighting and a panelled headboard wall — the Monolith bed with Aurora nightstands in oiled walnut.",
  },
  {
    name: "Haveli No. 9",
    meta: "Lahore · Dining hall",
    year: "2023",
    image: "/images/site/p5.jpg",
    blurb:
      "A long dining hall that seats fourteen at festival time — the Atlas slab at the centre, Rossa chairs in oak and cane, and the Ember sideboard backstage.",
  },
  {
    name: "The Study at 14/C",
    meta: "Lahore · Home library",
    year: "2023",
    image: "/images/site/p6.jpg",
    blurb:
      "A moody study lined with Grange shelving, the Nordic lounge in cognac leather, and a Studio desk that has already seen two manuscripts to completion.",
  },
];

export default function PortfolioPage() {
  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pt-32 pb-16 md:px-10 md:pt-44">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          The Portfolio
        </p>
        <h1 className="max-w-2xl font-display text-4xl text-bone italic md:text-6xl">
          Rooms we&apos;ve had the honour of furnishing.
        </h1>
        <p className="mt-6 max-w-xl text-bone-dim">
          Selected residences and rooms from the studio ledger — each project
          drawn, built and installed by our own workshop. Photographs are
          studio renders of representative interiors; client photography is
          shared privately by appointment.
        </p>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24 md:px-10">
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.name}>
              <BracketFrame className="block overflow-hidden">
                <div className="relative aspect-3/4 w-full overflow-hidden bg-surface">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5">
                    <p className="font-display text-lg text-bone italic">
                      {p.name}
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
                      {p.meta} · {p.year}
                    </p>
                  </div>
                </div>
              </BracketFrame>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim">
                {p.blurb}
              </p>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
