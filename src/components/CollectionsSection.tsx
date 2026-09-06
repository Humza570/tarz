import Link from "next/link";
import Image from "next/image";
import BracketFrame from "./BracketFrame";
import { CATEGORIES, byCategory, type CategoryId } from "@/lib/products";
import { ArrowRight } from "lucide-react";

const priceFrom = (id: CategoryId) =>
  Math.min(...byCategory(id).map((p) => p.price));

export default function CollectionsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
            The Collections
          </p>
          <h2 className="max-w-xl font-display text-4xl text-bone italic md:text-5xl">
            Built by category, not by trend.
          </h2>
        </div>
        <p className="font-mono text-xs tracking-[0.2em] text-bone-dim uppercase">
          20 pieces · prices from Rs. 12,500
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={`/shop?category=${c.id}`}
            className="group"
            aria-label={`Browse ${c.name}`}
          >
            <BracketFrame className="block overflow-hidden">
              <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover grayscale-[15%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
            </BracketFrame>
            <div className="mt-5 flex items-baseline justify-between">
              <h3 className="font-display text-2xl text-bone italic transition-colors group-hover:text-gold">
                {c.name}
              </h3>
              <span className="font-mono text-xs text-bone-dim">{c.code}</span>
            </div>
            <p className="mt-2 text-sm text-bone-dim">{c.blurb}</p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-gold uppercase transition-all group-hover:gap-4">
              From Rs. {priceFrom(c.id).toLocaleString("en-PK")}
              <ArrowRight size={12} strokeWidth={1.5} aria-hidden />
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
