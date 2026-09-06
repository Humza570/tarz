import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductMedia from "@/components/ProductMedia";
import ProductCard from "@/components/ProductCard";
import { SITE } from "@/lib/site";
import {
  PRODUCTS,
  getProduct,
  formatPKR,
  CATEGORY_LABEL,
} from "@/lib/products";
import { MessageCircle, PhoneCall, Ruler, Layers, Palette, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: `${product.tagline} ${formatPKR(product.price)} — ${CATEGORY_LABEL[product.category]}. ${product.dimensions.w}×${product.dimensions.d}×${product.dimensions.h} cm. Built to order in Lahore.`,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug,
  ).slice(0, 3);

  const waMessage = encodeURIComponent(
    `Assalam-o-Alaikum! I'm interested in the ${product.name} (${product.code}) listed at ${formatPKR(product.price)} on the Tarz website. Could you share availability, fabrics and delivery details?`,
  );

  const specs = [
    { icon: Ruler, label: "Dimensions (W×D×H)", value: `${product.dimensions.w} × ${product.dimensions.d} × ${product.dimensions.h} cm` },
    { icon: Layers, label: "Materials", value: product.materials.join(" · ") },
    { icon: Palette, label: "Finish", value: product.finish },
    { icon: Clock, label: "Lead time", value: product.leadTime },
    { icon: ShieldCheck, label: "Warranty", value: product.warranty },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pt-32 md:px-10 md:pt-36">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-bone-dim uppercase"
        >
          <Link href="/shop" className="hover:text-gold">
            Shop
          </Link>
          <span aria-hidden>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-gold"
          >
            {CATEGORY_LABEL[product.category]}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-gold">{product.code}</span>
        </nav>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-14 px-6 py-12 md:grid-cols-2 md:px-10 md:py-16">
        <ProductMedia
          image={product.image}
          alt={product.name}
          model={product.model}
          name={product.name}
        />

        <div className="flex flex-col">
          <p className="font-mono text-xs tracking-[0.35em] text-gold uppercase">
            {CATEGORY_LABEL[product.category]} · {product.code}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] text-bone italic md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 font-mono text-xs tracking-[0.28em] text-bone-dim uppercase">
            {product.tagline}
          </p>

          <div className="mt-8 flex items-end gap-4 border-y border-line py-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">
                List price
              </p>
              <p className="mt-1 font-mono text-3xl text-gold">
                {formatPKR(product.price)}
              </p>
            </div>
            <p className="pb-1 text-xs text-bone-dim">
              incl. delivery &amp; assembly in Lahore · 50% advance, balance on
              delivery
            </p>
          </div>

          <p className="mt-8 leading-relaxed text-bone-dim">
            {product.description}
          </p>

          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {specs.map((s) => (
              <div key={s.label} className="bg-ink p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  <s.icon size={12} strokeWidth={1.5} aria-hidden />
                  {s.label}
                </div>
                <p className="mt-2 text-sm font-medium text-bone">{s.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1e9e52] px-8 py-4 font-mono text-xs tracking-[0.25em] text-white uppercase transition-colors hover:bg-[#178a45]"
            >
              <MessageCircle size={15} strokeWidth={1.75} aria-hidden />
              Inquire on WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-gold px-8 py-4 font-mono text-xs tracking-[0.25em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink"
            >
              <PhoneCall size={15} strokeWidth={1.75} aria-hidden />
              Request a callback
            </Link>
          </div>

          <p className="mt-6 text-xs text-bone-dim">
            Sizes, fabrics and finishes can be customised — priced on request.
            Every piece is numbered and recorded in the studio ledger.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-6 pt-8 pb-24 md:px-10">
          <div className="mb-10 flex items-end justify-between border-t border-line pt-14">
            <h2 className="font-display text-3xl text-bone italic md:text-4xl">
              From the same room.
            </h2>
            <Link
              href={`/shop?category=${product.category}`}
              className="hidden font-mono text-xs tracking-[0.25em] text-bone-dim uppercase transition hover:text-gold sm:inline-flex sm:items-center sm:gap-2"
            >
              More {CATEGORY_LABEL[product.category]}
              <ArrowRight size={12} strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
