"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import ThemeToggle from "./ThemeToggle";

const subscribeNoop = () => () => {};
const useMounted = () =>
  useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mounted = useMounted();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = mounted && resolvedTheme === "light";
  // dark mark for light surfaces, light mark for dark surfaces
  const useDarkLogo = isLight ? !scrolled : scrolled;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-bone shadow-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Tarz home">
          <Image
            src={useDarkLogo ? "/logo/logo-dark.svg" : "/logo/logo-light.svg"}
            alt="Tarz"
            width={40}
            height={44}
            priority
            className="h-11 w-10"
          />
          <span
            className={`font-mono text-xs tracking-[0.3em] uppercase transition-colors duration-300 ${
              scrolled ? "text-ink" : "text-bone"
            }`}
          >
            Tarz
          </span>
        </Link>

        <nav
          className={`hidden items-center gap-8 font-mono text-xs tracking-[0.2em] uppercase transition-colors duration-300 md:flex ${
            scrolled ? "text-ink/70" : "text-bone-dim"
          }`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <ThemeToggle scrolled={scrolled} />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle scrolled={scrolled} />
          <button
            className={`flex flex-col gap-1.5 md:hidden ${scrolled ? "text-ink" : "text-bone"}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="block h-px w-6 bg-current" />
            <span className="block h-px w-6 bg-current" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          className={`flex flex-col gap-6 px-6 pt-2 pb-8 font-mono text-sm tracking-[0.2em] uppercase backdrop-blur transition-colors duration-300 md:hidden ${
            scrolled ? "bg-bone/95 text-ink/70" : "bg-ink/95 text-bone-dim"
          }`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
