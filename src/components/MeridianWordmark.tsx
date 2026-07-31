import Link from "next/link";

interface MeridianWordmarkProps {
  variant?: "stacked" | "horizontal" | "compact";
  tone?: "ink" | "chalk";
  className?: string;
}

export default function MeridianWordmark({ variant = "horizontal", tone = "ink", className }: MeridianWordmarkProps) {
  const textColor = tone === "chalk" ? "text-chalk" : "text-ink";
  const accentColor = tone === "chalk" ? "text-wheat" : "text-sunset";

  if (variant === "compact") {
    return (
      <Link href="/" aria-label="Nebraska Meridian home" className={`font-serif text-lg tracking-tight ${textColor} ${className ?? ""}`}>
        N<span className={accentColor}>—</span>M
      </Link>
    );
  }

  if (variant === "stacked") {
    return (
      <Link href="/" aria-label="Nebraska Meridian home" className={`block font-serif leading-[0.92] ${textColor} ${className ?? ""}`}>
        <span className="block text-3xl tracking-tight sm:text-4xl">NEBRASKA</span>
        <span className="block text-3xl tracking-tight sm:text-4xl">MERIDIAN</span>
      </Link>
    );
  }

  return (
    <Link href="/" aria-label="Nebraska Meridian home" className={`font-serif text-xl tracking-tight sm:text-2xl ${textColor} ${className ?? ""}`}>
      NEBRASKA <span className={accentColor}>—</span> MERIDIAN
    </Link>
  );
}
