import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import HomeOptionSwitcher from "@/components/HomeOptionSwitcher";
import ShowroomHeroClient from "@/components/3d/ShowroomHeroClient";
import { PRODUCTS, formatPKR } from "@/lib/products";

/* ------------------------------------------------------------------ */
/*  HOME OPTION B — "The Showroom"                                     */
/*  Cinematic 3D rotating display hero + editorial catalogue body.     */
/* ------------------------------------------------------------------ */

const ICONS = [
  "aura-sofa",
  "celeste-bed",
  "nordic-lounge",
] as const;

const STATS = (min: string) => [
  { n: "20", l: "Pieces in the collection" },
  { n: "04", l: "Collections, one discipline" },
  { n: min, l: "Entry price, no hidden costs" },
  { n: "48", l: "Days, drawing to delivery" },
];

export default function HomeTwo() {
  const iconPieces = ICONS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)!,
  );
  const min = Math.min(...PRODUCTS.map((p) => p.price));
  const catMin = (cat: string) =>
    Math.min(...PRODUCTS.filter((p) => p.category === cat).map((p) => p.price));
  const stats = STATS(formatPKR(min).replace("PKR ", ""));

  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />
      <HomeOptionSwitcher />

      {/* 1 — cinematic rotating showroom */}
      <ShowroomHeroClient />

      {/* 2 — gold stats band */}
      <section className="border-y border-line bg-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="px-6 py-10 md:px-8">
              <p className="font-display text-4xl text-gold italic md:text-5xl">
                {s.n}
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 — collections, asymmetric editorial grid */}
      <section className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase">
              Four rooms, four temperaments
            </p>
            <h2 className="mt-4 font-display text-5xl leading-none text-bone italic md:text-6xl">
              The collections.
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4 md:inline-flex"
          >
            All 20 pieces <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* seating — the tall card */}
          <CollectionCard
            href="/shop?cat=seating"
            img="/images/site/col-seating.jpg"
            name="Seating"
            note="Sofas, sectionals & chairs"
            from={formatPKR(catMin("seating"))}
            tall
            className="md:col-span-5 md:row-span-2"
          />
          <CollectionCard
            href="/shop?cat=dining"
            img="/images/site/col-dining.jpg"
            name="Dining & Tables"
            note="Tables for gathering"
            from={formatPKR(catMin("dining"))}
            className="md:col-span-7"
          />
          <CollectionCard
            href="/shop?cat=bedroom"
            img="/images/site/col-bedroom.jpg"
            name="Bedroom"
            note="Beds & bedside pieces"
            from={formatPKR(catMin("bedroom"))}
            className="md:col-span-4"
          />
          <CollectionCard
            href="/shop?cat=storage"
            img="/images/site/col-storage.jpg"
            name="Storage & Lighting"
            note="Shelving, consoles & lamps"
            from={formatPKR(catMin("storage"))}
            className="md:col-span-3"
          />
        </div>
      </section>

      {/* 4 — icon pieces, alternating editorial rows */}
      <section className="border-t border-line bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase">
            Start with the icons
          </p>
          <h2 className="mt-4 font-display text-5xl leading-none text-bone italic md:text-6xl">
            Pieces that anchor a room.
          </h2>

          <div className="mt-16 flex flex-col gap-20 md:gap-28">
            {iconPieces.map((p, i) => (
              <article
                key={p.slug}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
              >
                <div
                  className={`md:col-span-7 ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Link
                    href={`/shop/${p.slug}`}
                    className="group block overflow-hidden"
                  >
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={1024}
                      height={768}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </Link>
                </div>
                <div
                  className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}
                >
                  <p className="font-mono text-[11px] tracking-[0.3em] text-gold">
                    {String(i + 1).padStart(2, "0")} — {p.code}
                  </p>
                  <h3 className="mt-3 font-display text-4xl leading-tight text-bone italic">
                    {p.name}
                  </h3>
                  <p className="mt-3 font-display text-lg text-bone-dim italic">
                    {p.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-bone-dim">
                    {p.description.split(". ").slice(0, 2).join(". ")}.
                  </p>
                  <p className="mt-6 font-mono text-xs tracking-[0.2em] text-gold">
                    {formatPKR(p.price)}
                  </p>
                  <Link
                    href={`/shop/${p.slug}`}
                    className="mt-6 inline-flex items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4"
                  >
                    View in 3D <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — craft split */}
      <section className="border-t border-line">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[22rem]">
            <Image
              src="/images/site/craft-joinery.jpg"
              alt="Joinery detail"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent md:bg-gradient-to-r" />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 md:px-14 md:py-24">
            <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase">
              The workshop floor
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-bone italic md:text-5xl">
              Drawn first. Built once.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-bone-dim">
              Every Tarz piece begins as a floor plan — rails, joints and
              load paths decided before a single board is cut. Mortise-and-
              tenon joinery, kiln-dried hardwood, finishes rubbed by hand.
              The result is furniture with the discipline of architecture
              and the warmth of craft.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
              <div>
                <p className="font-display text-2xl text-gold italic">5 yr</p>
                <p className="mt-1">Frame warranty</p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold italic">100%</p>
                <p className="mt-1">Solid hardwood</p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold italic">1:1</p>
                <p className="mt-1">Made to order</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — quote band */}
      <section className="border-t border-line bg-ink">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <p className="font-display text-2xl leading-relaxed text-bone italic md:text-3xl">
            &ldquo;They sent me the drawing before they cut the wood. The
            finished sofa is that drawing, exactly — six months in, it still
            feels like the first week.&rdquo;
          </p>
          <p className="mt-6 font-mono text-[10px] tracking-[0.3em] text-bone-dim uppercase">
            Ayesha K. — Meridian Sectional, DHA Lahore
          </p>
        </div>
      </section>

      {/* 7 — price strip + CTA + footer */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center md:px-10">
          <p className="font-mono text-xs tracking-[0.25em] text-bone-dim uppercase">
            20 pieces · from {formatPKR(min)} · every price listed
          </p>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4"
          >
            Open the full catalogue <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}

/* ---------------- collection card ---------------- */

function CollectionCard({
  href,
  img,
  name,
  note,
  from,
  tall = false,
  className = "",
}: {
  href: string;
  img: string;
  name: string;
  note: string;
  from: string;
  tall?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden ${className}`}
    >
      <Image
        src={img}
        alt={name}
        width={1024}
        height={768}
        className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${
          tall ? "h-full min-h-[28rem]" : "aspect-[16/10]"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full p-6">
        <p className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">
          {note}
        </p>
        <div className="mt-2 flex items-end justify-between">
          <h3 className="font-display text-3xl text-bone italic md:text-4xl">
            {name}
          </h3>
          <p className="font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
            from {from}
          </p>
        </div>
      </div>
    </Link>
  );
}