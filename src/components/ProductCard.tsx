import Link from "next/link";
import Image from "next/image";
import BracketFrame from "./BracketFrame";
import { formatPKR, CATEGORY_LABEL, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <BracketFrame className="block overflow-hidden">
        <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 100vw"
            className="object-cover grayscale-[10%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
          {product.featured && (
            <span className="absolute top-4 left-4 bg-gold px-2 py-1 font-mono text-[10px] tracking-[0.22em] text-ink uppercase">
              Featured
            </span>
          )}
          <span className="absolute right-4 bottom-4 bg-ink/85 px-3 py-1.5 font-mono text-xs text-gold backdrop-blur-sm">
            {formatPKR(product.price)}
          </span>
        </div>
      </BracketFrame>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl text-bone italic transition-colors group-hover:text-gold">
          {product.name}
        </h3>
        <span className="font-mono text-[10px] tracking-[0.18em] text-bone-dim uppercase">
          {product.code}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-bone-dim">
        {product.tagline}{" "}
        <span className="text-gold">· {CATEGORY_LABEL[product.category]}</span>
      </p>
    </Link>
  );
}
