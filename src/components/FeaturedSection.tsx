import Link from "next/link";
import ProductCard from "./ProductCard";
import { getFeatured } from "@/lib/products";

export default function FeaturedSection() {
  const featured = getFeatured();

  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
            The Collection
          </p>
          <h2 className="max-w-xl font-display text-4xl text-bone italic md:text-5xl">
            Selected pieces, priced honestly.
          </h2>
        </div>
        <Link
          href="/shop"
          className="font-mono text-xs tracking-[0.25em] text-bone-dim uppercase transition hover:text-gold"
        >
          View all 20 pieces →
        </Link>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
