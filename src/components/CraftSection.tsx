import Image from "next/image";
import Link from "next/link";
import BracketFrame from "./BracketFrame";

export default function CraftSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:grid-cols-2 md:px-10 md:py-32">
      <BracketFrame className="block order-2 md:order-1">
        <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
          <Image
            src="/images/site/craft-wood.jpg"
            alt="Walnut grain detail with brass inlay"
            fill
            sizes="(min-width:768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </BracketFrame>

      <div className="order-1 flex flex-col justify-center md:order-2">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          The Craft
        </p>
        <h2 className="font-display text-4xl text-bone italic md:text-5xl">
          Every joint is a decision, not an accident.
        </h2>
        <p className="mt-6 max-w-md text-bone-dim">
          Tarz pieces are drawn the way buildings are drawn — with load, line
          and proportion decided before a single cut is made. The result is
          furniture that reads as architecture at the scale of a room: walnut
          that is oiled rather than sealed, brass that is left to live, and
          joinery that a century of use will only improve.
        </p>
        <div className="mt-8 grid max-w-md grid-cols-2 gap-px border border-line bg-line">
          {[
            ["Built to order", "Nothing sits in a warehouse"],
            ["Hand-finished", "Oil, wax and patina — never plastic"],
            ["Numbered pieces", "Every item in the studio ledger"],
            ["5-year frames", "Structural warranty, in writing"],
          ].map(([t, d]) => (
            <div key={t} className="bg-ink p-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                {t}
              </p>
              <p className="mt-2 text-xs text-bone-dim">{d}</p>
            </div>
          ))}
        </div>
        <Link
          href="/about"
          className="mt-10 inline-flex w-fit items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4"
        >
          Read our story
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
