import type { ReactNode } from "react";

export function Section({
  eyebrow, title, description, children, className = "",
}: { eyebrow?: string; title?: string; description?: string; children?: ReactNode; className?: string }) {
  return (
    <section className={`py-20 md:py-28 ${className}`}>
      <div className="container-x">
        {(eyebrow || title || description) && (
          <div className="mx-auto max-w-3xl text-center">
            {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>}
            {title && <h2 className="mt-3 text-3xl font-bold text-balance md:text-5xl">{title}</h2>}
            {description && <p className="mt-4 text-base text-muted-foreground md:text-lg">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
