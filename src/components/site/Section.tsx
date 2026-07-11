import type { ReactNode } from "react";

export function Section({
  eyebrow, title, description, children, className = "", h1 = false, patterned = false,
}: {
  eyebrow?: string; title?: string; description?: string; children?: ReactNode;
  className?: string; h1?: boolean; patterned?: boolean;
}) {
  return (
    <section className={`relative py-20 md:py-28 ${className}`}>
      {patterned && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-pattern opacity-40 light:opacity-30" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-background/70 light:bg-background/60" />
        </>
      )}
      <div className="container-x">
        {(eyebrow || title || description) && (
          <div className="mx-auto max-w-3xl text-center">
            {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>}
            {title && (h1 ? (
              <h1 className="mt-3 text-3xl font-bold text-balance md:text-5xl">{title}</h1>
            ) : (
              <h2 className="mt-3 text-3xl font-bold text-balance md:text-5xl">{title}</h2>
            ))}
            {description && <p className="mt-4 text-base text-muted-foreground md:text-lg">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
