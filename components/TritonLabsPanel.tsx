import { tritonLabs } from "@/lib/divisions";

const darkBadge =
  "inline-flex items-center rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[0.6875rem] font-semibold leading-tight text-blue-50";

export default function TritonLabsPanel({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      id={tritonLabs.id}
      className={`ba-triton-labs-panel overflow-hidden rounded-2xl border border-white/10 bg-brand-navy shadow-brand ${className}`.trim()}
    >
      <div className="grid gap-8 px-6 py-8 md:px-10 md:py-11 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:px-14 lg:py-14">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={darkBadge}>{tritonLabs.designation}</span>
            {tritonLabs.statusLabel && (
              <span className={darkBadge}>
                Status: {tritonLabs.statusLabel}
              </span>
            )}
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-blue-200/65">
            {tritonLabs.parentLabel}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {tritonLabs.name}
          </h2>
          <p className="mt-2 text-base font-semibold text-blue-100/90 md:text-lg">
            {tritonLabs.tagline}
          </p>
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-blue-100/75 md:text-base">
            {tritonLabs.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200/65">
            {tritonLabs.areasLabel}
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {tritonLabs.areas.map((area) => (
              <li
                key={area}
                className="flex min-h-[3.25rem] items-start gap-3 rounded-xl border border-white/12 bg-white/[0.045] px-4 py-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-atlantic-light"
                />
                <span className="text-sm font-medium leading-snug text-blue-50/95">
                  {area}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-white/[0.03] px-6 py-6 md:px-10 lg:px-14">
        <div className="grid gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200/65">
              Core initiative
            </p>
            <h3 className="mt-1.5 text-xl font-semibold text-white">TRITON</h3>
            <p className="mt-1 text-sm text-blue-100/70">
              Intelligent trading and market research system
            </p>
          </div>
          <div className="space-y-2.5 text-sm leading-relaxed text-blue-100/75">
            <p>
              TRITON is a core research and development initiative within
              Triton Labs. It remains a distinct system and is not offered as a
              commercial product.
            </p>
            <p className="text-xs text-blue-100/60">
              {tritonLabs.note} Research methods, models, and results are not
              published on this website.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
