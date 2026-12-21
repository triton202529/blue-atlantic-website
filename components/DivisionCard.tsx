import Link from "next/link";
import Card from "@/components/Card";
import type { CorporateDivision } from "@/lib/divisions";

interface DivisionCardProps {
  division: CorporateDivision;
  /** "summary" for overview contexts, "detail" for the full division profile. */
  variant?: "summary" | "detail";
  href?: string;
  linkLabel?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
}

export default function DivisionCard({
  division,
  variant = "summary",
  href,
  linkLabel,
  headingLevel = "h3",
  className = "",
}: DivisionCardProps) {
  const Heading = headingLevel;
  const detail = variant === "detail";

  return (
    <Card
      id={detail ? division.id : undefined}
      hover={!detail}
      className={`ba-division-card card-accent-pillar-1 flex h-full flex-col ${
        detail ? "!p-6 md:!p-8" : "!p-5 md:!p-6"
      } ${className}`.trim()}
    >
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-brand-border/60 pb-2.5">
        <span className="ba-availability-badge ba-availability-badge--neutral">
          {division.designation}
        </span>
        {division.statusLabel && (
          <span className="ba-availability-badge ba-availability-badge--available">
            {division.statusLabel}
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-brand-muted">
        {division.parentLabel}
      </p>
      <Heading
        className={`mt-1 font-semibold tracking-tight text-brand-navy ${
          detail ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
        }`}
      >
        {division.name}
      </Heading>
      <p className="mt-1.5 text-sm font-semibold text-brand-atlantic md:text-base">
        {division.tagline}
      </p>

      {detail ? (
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted md:text-base">
          {division.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-muted">
          {division.summary}
        </p>
      )}

      {detail && (
        <div className="mt-6 flex-1 border-t border-brand-border/70 pt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-navy/70">
            {division.areasLabel}
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {division.areas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-2.5 text-sm text-brand-navy/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-atlantic"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {detail && division.note && (
        <p className="mt-5 text-xs leading-relaxed text-brand-muted">
          {division.note}
        </p>
      )}

      {href && (
        <div className="mt-4">
          <Link
            href={href}
            className="inline-flex min-h-[var(--touch-min)] items-center text-sm font-medium text-brand-atlantic transition-colors hover:underline"
          >
            {linkLabel ?? `Learn about ${division.name}`}
            <span aria-hidden="true" className="ml-1.5">
              →
            </span>
          </Link>
        </div>
      )}
    </Card>
  );
}
