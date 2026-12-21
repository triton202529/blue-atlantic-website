import Image from "next/image";
import PlatformAvailabilityBadge from "@/components/PlatformAvailabilityBadge";
import {
  companyStructureIntro,
  companyStructureRows,
  type CompanyStructureRow,
} from "@/lib/company-structure";

function StructureTableLogo({ row }: { row: CompanyStructureRow }) {
  const maxHeight = row.isSeal ? 32 : 28;

  if (!row.logoSrc) {
    // No approved logo asset: keep column alignment without inventing a mark.
    return (
      <div
        aria-hidden="true"
        className="structure-table-logo-cell flex w-10 shrink-0"
      />
    );
  }

  return (
    <div className="structure-table-logo-cell flex w-10 shrink-0 items-center justify-center">
      <Image
        src={row.logoSrc}
        alt={row.logoAlt ?? ""}
        width={40}
        height={maxHeight}
        className="structure-table-logo object-contain object-center"
        style={{ maxHeight }}
      />
    </div>
  );
}

interface CompanyStructureTableProps {
  className?: string;
}

export default function CompanyStructureTable({
  className = "",
}: CompanyStructureTableProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-brand-border bg-white shadow-brand ${className}`}
    >
      <div className="border-b border-brand-border bg-brand-soft/50 px-5 py-6 md:px-8 md:py-7">
        <h2 className="type-card text-brand-navy md:text-xl">
          Portfolio structure
        </h2>
        <p className="mt-2.5 max-w-3xl type-body-sm leading-relaxed text-brand-muted md:text-base">
          {companyStructureIntro}
        </p>
      </div>

      {/* Mobile: stacked rows to avoid forcing a wide table */}
      <div className="space-y-0 md:hidden">
        {companyStructureRows.map((row, index) => (
          <div
            key={row.id}
            className={`px-5 py-5 ${
              index < companyStructureRows.length - 1
                ? "border-b border-brand-border/80"
                : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <StructureTableLogo row={row} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-navy">
                  {row.name}
                </p>
                <p className="mt-0.5 text-xs text-brand-muted">{row.area}</p>
              </div>
            </div>
            <p className="mt-3 type-body-sm leading-relaxed text-brand-muted">
              {row.role}
            </p>
            <div className="mt-2.5">
              <PlatformAvailabilityBadge kind={row.status} />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: structured table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-brand-border bg-brand-soft/30">
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-brand-muted md:px-8">
                Platform / initiative
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Focus
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                What it does
              </th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-brand-muted md:px-8">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {companyStructureRows.map((row, index) => (
              <tr
                key={row.id}
                className={
                  index < companyStructureRows.length - 1
                    ? "border-b border-brand-border/80"
                    : ""
                }
              >
                <td className="px-6 py-5 md:px-8">
                  <div className="flex items-center gap-3">
                    <StructureTableLogo row={row} />
                    <span className="text-sm font-semibold text-brand-navy">
                      {row.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-5 text-sm text-brand-navy/85">
                  {row.area}
                </td>
                <td className="px-4 py-5 text-sm leading-relaxed text-brand-muted">
                  {row.role}
                </td>
                <td className="px-6 py-5 md:px-8">
                  <PlatformAvailabilityBadge kind={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
