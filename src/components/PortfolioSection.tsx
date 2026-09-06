import Image from "next/image";
import Link from "next/link";
import BracketFrame from "./BracketFrame";

const projects = [
  {
    name: "Kinari Residence",
    meta: "Lahore · Full home · 22 pieces",
    image: "/images/site/p1.jpg",
  },
  {
    name: "The Screen House",
    meta: "Lahore · Living & lounge",
    image: "/images/site/p2.jpg",
  },
  {
    name: "Villa Verta",
    meta: "Islamabad · Double-height living",
    image: "/images/site/p3.jpg",
  },
];

export default function PortfolioSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:px-10">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-gold uppercase">
            From the Portfolio
          </p>
          <h2 className="font-display text-4xl text-bone italic md:text-5xl">
            Spaces we&apos;ve furnished.
          </h2>
        </div>
        <Link
          href="/portfolio"
          className="font-mono text-xs tracking-[0.25em] text-bone-dim uppercase transition hover:text-gold"
        >
          View full portfolio →
        </Link>
      </div>

      <div className="grid gap-10 md:grid-cols-3">
        {projects.map((p) => (
          <Link key={p.name} href="/portfolio" className="group">
            <BracketFrame className="block overflow-hidden">
              <div className="relative aspect-3/4 w-full overflow-hidden bg-surface">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5">
                  <p className="font-display text-lg text-bone italic">
                    {p.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
                    {p.meta}
                  </p>
                </div>
              </div>
            </BracketFrame>
          </Link>
        ))}
      </div>
    </section>
  );
}
