"use client";

import dynamic from "next/dynamic";

const CatalogueFlipbook = dynamic(() => import("./CatalogueFlipbook"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto flex h-[72vh] w-full max-w-5xl items-center justify-center border border-line bg-surface md:h-[82vh]">
      <p className="animate-pulse font-mono text-xs tracking-[0.3em] text-bone-dim uppercase">
        Binding the catalogue…
      </p>
    </div>
  ),
});

export default function CatalogueFlipbookClient() {
  return <CatalogueFlipbook />;
}
