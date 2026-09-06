import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import CollectionsSection from "@/components/CollectionsSection";
import FeaturedSection from "@/components/FeaturedSection";
import CraftSection from "@/components/CraftSection";
import PortfolioSection from "@/components/PortfolioSection";
import CTASection from "@/components/CTASection";
import HeroSceneClient from "@/components/3d/HeroSceneClient";
import { PRODUCTS, formatPKR } from "@/lib/products";
import HomeOptionSwitcher from "@/components/HomeOptionSwitcher";
export default function Home() {
  const min = Math.min(...PRODUCTS.map((p) => p.price));

  return (
    <main className="flex min-h-screen flex-col bg-ink">
      <Navbar />
      <HomeOptionSwitcher />
      <section className="relative flex h-screen w-full items-end overflow-hidden bg-ink">
        <HeroSceneClient />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 md:px-10">
          <p className="mb-4 font-mono text-xs tracking-[0.35em] text-gold uppercase">
            Tarz Furniture Studio · Lahore
          </p>
          <h1 className="max-w-2xl font-display text-6xl leading-[1.05] text-bone italic md:text-8xl">
            Furniture, in architectural form.
          </h1>
          <p className="mt-6 max-w-md text-bone-dim">
            Every piece is drawn with the discipline of a floor plan and
            finished with the warmth of hand-worked material. Twenty pieces,
            one interactive 3D catalogue — prices listed up front.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="/shop"
              className="inline-flex w-fit items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4"
            >
              Explore the collection
              <span aria-hidden>→</span>
            </a>
            <p className="font-mono text-[11px] tracking-[0.2em] text-bone-dim uppercase">
              {PRODUCTS.length} pieces · from {formatPKR(min)}
            </p>
          </div>
        </div>
      </section>

      <Marquee />
      <CollectionsSection />
      <FeaturedSection />
      <CraftSection />
      <PortfolioSection />
      <CTASection />
      <Footer />
    </main>
  );
}
