const words = ["OAK", "WALNUT", "BRASS", "LINEN", "STONE", "LEATHER", "BOUCLE", "TRAVERTINE"];

export default function Marquee() {
  const track = [...words, ...words, ...words];

  return (
    <div className="relative overflow-hidden border-y border-line bg-surface py-4">
      <div className="animate-marquee flex w-max gap-12 font-mono text-sm tracking-[0.35em] text-bone-dim uppercase">
        {track.map((w, i) => (
          <span key={i} className="flex items-center gap-12">
            {w}
            <span className="text-gold">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
