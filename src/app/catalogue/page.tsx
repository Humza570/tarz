import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CatalogueFlipbookClient from "@/components/catalogue/CatalogueFlipbookClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Catalogue",
  description:
    "Browse the Tarz furniture catalogue as an interactive 3D flipbook — every page set to true A4 with prices in PKR.",
};

/** Live count of the drop-in images in public/catalogue/source/. */
const ALLOWED = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);
const LEGACY = 25;

function countDropInPages(): number {
  try {
    const dir = path.join(process.cwd(), "public", "catalogue", "source");
    return fs
      .readdirSync(dir)
      .filter((f) => ALLOWED.has(path.extname(f).toLowerCase())).length;
  } catch {
    return 0;
  }
}

export default function CataloguePage() {
  const dropped = countDropInPages();
  const total = dropped > 0 ? dropped : LEGACY;

  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pt-32 pb-10 md:px-10 md:pt-44">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          The Catalogue
        </p>
        <h1 className="max-w-2xl font-display text-4xl text-bone italic md:text-6xl">
          Every piece, one page at a time.
        </h1>
        <p className="mt-6 max-w-md text-bone-dim">
          {total} pages — cover to collection. Every page is set to true A4,
          the same proportions as the printed book we hand clients at the
          studio. Click or drag a corner to turn the page, or swipe on mobile.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 font-mono text-[11px] tracking-[0.2em] text-bone-dim uppercase">
          <span>{total} pages</span>
          <span>True A4 · print proportions</span>
          <span>Studio photography</span>
          <span className="text-gold">PKR throughout</span>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10">
        <CatalogueFlipbookClient />
        <p className="mx-auto mt-8 max-w-2xl text-center font-mono text-[10px] tracking-[0.25em] text-bone-dim uppercase">
          Tip: hold and drag a page corner for the full paper-turn effect
        </p>
      </section>

      <Footer />
    </main>
  );
}