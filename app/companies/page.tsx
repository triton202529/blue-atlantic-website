import type { Metadata } from "next";
import CompanyCard from "@/components/CompanyCard";
import CompanyStructureTable from "@/components/CompanyStructureTable";
import ContentSection from "@/components/ContentSection";
import DivisionCard from "@/components/DivisionCard";
import HeroSection from "@/components/HeroSection";
import SectionHeader from "@/components/SectionHeader";
import { blueAtlanticTechnologies, tritonLabs } from "@/lib/divisions";
import { buildPageMetadata } from "@/lib/page-metadata";
import { companies, companyGroupOrder, companyGroups } from "@/lib/site";

const pageDescription =
  "Explore Blue Atlantic's platforms and systems across financial technology, digital commerce, workforce technology, intelligent systems, and productivity applications, plus the Blue Atlantic Technologies and Triton Labs divisions.";

export const metadata: Metadata = buildPageMetadata({
  title: "Platforms and systems",
  description: pageDescription,
  path: "/companies",
});

export default function CompaniesPage() {
  return (
    <>
      <HeroSection
        compact
        wide
        eyebrow="Ecosystem"
        headline="Blue Atlantic platforms and systems"
        supportingCopy="Blue Atlantic develops technology platforms designed to strengthen commerce, finance, workforce, intelligence, and productivity across the Caribbean and beyond."
        backgroundImage={{
          src: "/images/platforms/platforms-caribbean-hero.webp",
          sizes: "100vw",
          treatment: "platforms",
        }}
      />
      <div className="platforms-page-surface">
        <ContentSection
          surface="blue"
          dense
          className="!bg-transparent"
          containerClassName="!pt-10 !pb-2 md:!pt-12 md:!pb-4 lg:!pt-14 lg:!pb-4"
        >
          <SectionHeader
            label="Corporate divisions"
            title="Blue Atlantic Technologies and Triton Labs"
            description="Blue Atlantic Technologies is the company's technology division. Triton Labs is its dedicated research and development division. They are corporate divisions of Blue Atlantic, not separately listed products."
            className="!mb-8 md:!mb-10"
          />
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            <DivisionCard
              division={blueAtlanticTechnologies}
              href="/technology#blue-atlantic-technologies"
              linkLabel="Explore Blue Atlantic Technologies"
            />
            <DivisionCard
              division={tritonLabs}
              href="/technology#triton-labs"
              linkLabel="Explore Triton Labs"
            />
          </div>
        </ContentSection>
        <ContentSection
          surface="blue"
          dense
          className="!bg-transparent"
          containerClassName="!pt-10 !pb-8 md:!pt-12 md:!pb-10 lg:!pt-14 lg:!pb-12"
        >
          <SectionHeader
            label="Portfolio"
            title="Platforms and systems"
            description="The portfolio below outlines Blue Atlantic's current platforms and systems, their focus areas, and their availability. Platforms that are publicly available are shown separately from those that are in development, Coming Soon, or part of ongoing research."
            className="!mb-8 md:!mb-10"
          />
          <CompanyStructureTable className="ba-platforms-structure mb-10 md:mb-12 lg:mb-14" />
          <div className="space-y-10 md:space-y-12">
            {companyGroupOrder.map((groupId) => {
              const group = companyGroups[groupId];
              const groupCompanies = companies.filter(
                (company) => company.group === groupId,
              );

              if (groupCompanies.length === 0) {
                return null;
              }

              return (
                <section
                  key={groupId}
                  aria-labelledby={`platform-group-${groupId}`}
                >
                  <div className="mb-5 max-w-3xl border-b border-brand-border/70 pb-4">
                    <h3
                      id={`platform-group-${groupId}`}
                      className="text-xl font-semibold tracking-tight text-brand-navy md:text-2xl"
                    >
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted md:text-base">
                      {group.description}
                    </p>
                  </div>
                  <div className="ba-platforms-cards grid gap-5 md:grid-cols-2">
                    {groupCompanies.map((company) => (
                      <CompanyCard
                        key={company.id}
                        id={company.id}
                        name={company.name}
                        category={company.category}
                        availability={company.availability}
                        accent={company.accent}
                        description={company.detailDescription}
                        href={company.href}
                        externalLink={company.externalLink}
                        relationship={company.relationship}
                        availabilityNote={company.availabilityNote}
                        highlightsLabel={company.highlightsLabel}
                        highlights={company.highlights}
                        compact
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </ContentSection>
      </div>
    </>
  );
}
