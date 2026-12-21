import Button from "@/components/Button";
import ContentSection from "@/components/ContentSection";
import DivisionCard from "@/components/DivisionCard";
import SectionHeader from "@/components/SectionHeader";
import { blueAtlanticTechnologies, tritonLabs } from "@/lib/divisions";

export default function HomeDivisions() {
  return (
    <ContentSection surface="soft" dense containerClassName="!max-w-7xl">
      <SectionHeader
        label="Technology and research"
        title="Blue Atlantic Technologies and Triton Labs"
        description="Blue Atlantic's technology work is led by Blue Atlantic Technologies, the company's technology division. Triton Labs is its dedicated research and development division."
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
      <div className="mt-6">
        <Button href="/technology" variant="secondary">
          Explore technology
        </Button>
      </div>
    </ContentSection>
  );
}
