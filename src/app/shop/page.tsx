import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShopClient from "@/components/ShopClient";
import { PRODUCTS, formatPKR } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop the Collection",
  description:
    "Browse all twenty Tarz pieces — sofas, beds, tables and storage — with prices in PKR. Filter by category, search by material, and open any piece in 3D.",
};

export default function ShopPage() {
  const min = Math.min(...PRODUCTS.map((p) => p.price));
  const max = Math.max(...PRODUCTS.map((p) => p.price));

  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pt-32 pb-10 md:px-10 md:pt-40">
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
          The Shop
        </p>
        <h1 className="max-w-3xl font-display text-4xl text-bone italic md:text-6xl">
          Every piece. Every price. No guessing.
        </h1>
        <p className="mt-6 max-w-xl text-bone-dim">
          {PRODUCTS.length} pieces across four categories, each built to order
          in our Lahore workshop. Prices range from {formatPKR(min)} to{" "}
          {formatPKR(max)} — listed up front, inclusive of delivery within
          Lahore. Tap any piece for full specifications and an interactive 3D
          view.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
            <p className="font-mono text-xs tracking-[0.25em] text-bone-dim uppercase">
              Loading the collection…
            </p>
          </div>
        }
      >
        <ShopClient />
      </Suspense>

      <Footer />
    </main>
  );
}
