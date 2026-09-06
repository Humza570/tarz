"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import {
  PRODUCTS,
  CATEGORIES,
  formatPKR,
  type CategoryId,
} from "@/lib/products";
import { Search, SlidersHorizontal } from "lucide-react";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name A–Z" },
];

export default function ShopClient() {
  const params = useSearchParams();
  const initial = params.get("category") as CategoryId | null;

  const [cat, setCat] = useState<CategoryId | "all">(
    initial && CATEGORIES.some((c) => c.id === initial) ? initial : "all",
  );
  const [sort, setSort] = useState<SortKey>("featured");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    let out = [...PRODUCTS];
    if (cat !== "all") out = out.filter((p) => p.category === cat);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      out = out.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.materials.join(" ").toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case "price-asc":
        out.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        out.sort((a, b) => b.price - a.price);
        break;
      case "name":
        out.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        out.sort(
          (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
        );
    }
    return out;
  }, [cat, sort, query]);

  const shown = list.length;
  const min = list.length ? Math.min(...list.map((p) => p.price)) : 0;
  const max = list.length ? Math.max(...list.map((p) => p.price)) : 0;

  return (
    <div>
      {/* filter rail */}
      <div className="border-y border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="scroll-thin flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => setCat("all")}
              aria-pressed={cat === "all"}
              className={`border px-4 py-2 font-mono text-[11px] tracking-[0.2em] whitespace-nowrap uppercase transition-colors ${
                cat === "all"
                  ? "border-gold bg-gold text-ink"
                  : "border-line text-bone-dim hover:border-gold hover:text-gold"
              }`}
            >
              All · {PRODUCTS.length}
            </button>
            {CATEGORIES.map((c) => {
              const n = PRODUCTS.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  aria-pressed={cat === c.id}
                  className={`border px-4 py-2 font-mono text-[11px] tracking-[0.2em] whitespace-nowrap uppercase transition-colors ${
                    cat === c.id
                      ? "border-gold bg-gold text-ink"
                      : "border-line text-bone-dim hover:border-gold hover:text-gold"
                  }`}
                >
                  {c.name} · {n}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label className="relative flex items-center">
              <Search
                size={13}
                strokeWidth={1.5}
                className="pointer-events-none absolute left-3 text-bone-dim"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces, codes, materials…"
                aria-label="Search products"
                className="w-56 border border-line bg-ink py-2 pr-3 pl-8 font-mono text-xs text-bone placeholder:text-bone-dim focus:border-gold focus:outline-none"
              />
            </label>
            <label className="relative flex items-center">
              <SlidersHorizontal
                size={13}
                strokeWidth={1.5}
                className="pointer-events-none absolute left-3 text-bone-dim"
                aria-hidden
              />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort products"
                className="cursor-pointer appearance-none border border-line bg-ink py-2 pr-3 pl-8 font-mono text-xs text-bone focus:border-gold focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* result summary */}
      <div className="mx-auto max-w-7xl px-6 pt-10 md:px-10">
        <p className="font-mono text-xs tracking-[0.22em] text-bone-dim uppercase">
          {shown} {shown === 1 ? "piece" : "pieces"} ·{" "}
          {list.length ? `${formatPKR(min)} – ${formatPKR(max)}` : "—"}
        </p>
      </div>

      {/* grid */}
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        {list.length ? (
          <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={`${p.slug}-${sort}`} product={p} />
            ))}
          </div>
        ) : (
          <div className="border border-line bg-surface px-8 py-20 text-center">
            <p className="font-display text-3xl text-bone italic">
              Nothing matches that search.
            </p>
            <p className="mt-3 text-sm text-bone-dim">
              Try a different keyword, or clear the filters to see all twenty
              pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCat("all");
              }}
              className="mt-6 border border-gold px-6 py-3 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:bg-gold hover:text-ink"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
