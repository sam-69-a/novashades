import { site } from "@/lib/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" role="img">
      <defs>
        <linearGradient id="nvGradA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.16 245)" />
          <stop offset="100%" stopColor="oklch(0.55 0.20 258)" />
        </linearGradient>
        <linearGradient id="nvGradB" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(0.95 0.02 245)" />
          <stop offset="100%" stopColor="oklch(0.72 0.16 245)" />
        </linearGradient>
      </defs>
      <path d="M20 2 L36 11 L36 29 L20 38 L4 29 L4 11 Z" fill="url(#nvGradA)" opacity="0.14" stroke="url(#nvGradA)" strokeWidth="1.4" />
      <path d="M11 30 L11 12 L14.5 12 L14.5 30 Z" fill="url(#nvGradB)" />
      <path d="M11 12 L28.5 30 L25 30 L11 15.5 Z" fill="url(#nvGradB)" />
      <path d="M25.5 30 L25.5 12 L29 12 L29 30 Z" fill="url(#nvGradB)" />
      <path d="M8 10 Q20 6 32 10" fill="none" stroke="url(#nvGradA)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="10" r="1.4" fill="url(#nvGradA)" />
      <circle cx="32" cy="10" r="1.4" fill="url(#nvGradA)" />
    </svg>
  );
}

export function Logo({ variant = "default", showTagline = true }: { variant?: "default" | "compact"; showTagline?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-black tracking-[0.14em] text-foreground">
          NOVA <span className="text-primary">SHADES</span>
          {variant === "default" && <span className="text-foreground/70"> &amp; FABRICATORS</span>}
        </span>
        {showTagline && (
          <span className="mt-1 font-display text-[9px] font-semibold uppercase tracking-[0.24em] text-primary/80">
            {site.seoTagline.split(" ").slice(0, 5).join(" ")}
          </span>
        )}
      </span>
      <span className="sr-only">{site.name} \u2014 {site.seoTagline}</span>
    </span>
  );
}
