"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Floating A/B pill so a client can hop between the two homepage
 * options during review. Renders on / and /home-2 only.
 */
export default function HomeOptionSwitcher() {
  const path = usePathname();
  if (path !== "/" && path !== "/home-2") return null;
  const isB = path === "/home-2";

  return (
    <div className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-line bg-ink/90 p-1.5 font-mono text-[10px] tracking-[0.18em] uppercase shadow-lg backdrop-blur-md">
        <Link
          href="/"
          className={`rounded-full px-4 py-1.5 transition-colors ${
            !isB
              ? "bg-gold text-ink"
              : "text-bone-dim hover:text-gold"
          }`}
        >
          A · Atelier
        </Link>
        <Link
          href="/home-2"
          className={`rounded-full px-4 py-1.5 transition-colors ${
            isB
              ? "bg-gold text-ink"
              : "text-bone-dim hover:text-gold"
          }`}
        >
          B · Showroom
        </Link>
      </div>
    </div>
  );
}