import Link from "next/link";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="font-display text-3xl text-bone italic">Tarz</p>
            <p className="mt-3 max-w-xs text-sm text-bone-dim">
              Furniture drawn like architecture, built for considered living.
              Every price listed. Every piece built to order.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs tracking-[0.2em] text-bone-dim uppercase">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-gold">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="font-mono text-xs tracking-[0.2em] text-bone-dim uppercase">
            <p>{SITE.city}</p>
            <p className="mt-2">{SITE.phone}</p>
            <p className="mt-2">{SITE.email}</p>
            <p className="mt-2">{SITE.hours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 font-mono text-xs text-bone-dim md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">
            Designed &amp; built in Lahore
          </p>
        </div>
      </div>
    </footer>
  );
}
