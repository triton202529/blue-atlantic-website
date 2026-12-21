import Card from "@/components/Card";
import { organizationLevels } from "@/lib/divisions";

const nodeStyles = [
  "border-brand-navy bg-brand-navy text-white",
  "border-brand-atlantic/40 bg-brand-surface-blue text-brand-navy",
  "border-brand-atlantic/30 bg-white text-brand-navy",
  "border-brand-border bg-brand-soft text-brand-navy",
] as const;

const roleStyles = [
  "text-blue-100/75",
  "text-brand-muted",
  "text-brand-muted",
  "text-brand-muted",
] as const;

export default function OrganizationDiagram({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Card
      className={`ba-org-panel card-accent-neutral flex h-full flex-col !p-6 md:!p-8 ${className}`.trim()}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-atlantic">
        Organization
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-brand-navy md:text-2xl">
        How the pieces fit
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
        Blue Atlantic Technologies and Triton Labs are corporate divisions.
        TRITON is a system developed within Triton Labs.
      </p>

      <ol
        className="ba-org-diagram mt-6 flex flex-1 flex-col justify-center"
        aria-label="Blue Atlantic corporate structure"
      >
        {organizationLevels.map((level, index) => (
          <li key={level.id} className="ba-org-node">
            <div
              className={`mx-auto w-full max-w-sm rounded-xl border px-5 py-3.5 text-center shadow-brand ${nodeStyles[index]}`}
            >
              <p className="text-sm font-semibold md:text-base">{level.name}</p>
              <p className={`mt-0.5 text-xs ${roleStyles[index]}`}>
                {level.role}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
