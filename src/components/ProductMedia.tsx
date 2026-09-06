"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Box, Camera } from "lucide-react";
import BracketFrame from "./BracketFrame";
import type { ModelType } from "@/lib/products";

const ProductViewer3D = dynamic(
  () => import("@/components/3d/ProductViewer3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-surface">
        <p className="animate-pulse font-mono text-xs tracking-[0.3em] text-bone-dim uppercase">
          Preparing 3D model…
        </p>
      </div>
    ),
  },
);

export default function ProductMedia({
  image,
  alt,
  model,
  name,
}: {
  image: string;
  alt: string;
  model: ModelType;
  name: string;
}) {
  const [view, setView] = useState<"photo" | "3d">("photo");

  return (
    <div>
      <div className="mb-5 flex gap-2">
        <button
          type="button"
          onClick={() => setView("photo")}
          aria-pressed={view === "photo"}
          className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors ${
            view === "photo"
              ? "border-gold bg-gold text-ink"
              : "border-line text-bone-dim hover:border-gold hover:text-gold"
          }`}
        >
          <Camera size={13} strokeWidth={1.5} aria-hidden />
          Photograph
        </button>
        <button
          type="button"
          onClick={() => setView("3d")}
          aria-pressed={view === "3d"}
          className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors ${
            view === "3d"
              ? "border-gold bg-gold text-ink"
              : "border-line text-bone-dim hover:border-gold hover:text-gold"
          }`}
        >
          <Box size={13} strokeWidth={1.5} aria-hidden />
          3D View
        </button>
      </div>

      <BracketFrame className="block overflow-hidden">
        {view === "photo" ? (
          <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              priority
              className="object-cover"
            />
          </div>
        ) : (
          <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
            <ProductViewer3D model={model} />
          </div>
        )}
      </BracketFrame>

      <p className="mt-4 font-mono text-[10px] tracking-[0.25em] text-bone-dim uppercase">
        {view === "photo"
          ? `${name} — studio photograph`
          : "Interactive model — drag to rotate, scroll to zoom"}
      </p>
    </div>
  );
}
