import type { ReactNode } from "react";

export default function BracketFrame({
  children,
  className = "",
  tone = "gold",
}: {
  children: ReactNode;
  className?: string;
  tone?: "gold" | "bone";
}) {
  const stroke = tone === "gold" ? "border-gold" : "border-bone";

  return (
    <div className={`relative ${className}`}>
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-2 -left-2 h-6 w-6 border-t-2 border-l-2 ${stroke}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-2 -right-2 h-6 w-6 border-t-2 border-r-2 ${stroke}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 ${stroke}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 ${stroke}`}
      />
      {children}
    </div>
  );
}
