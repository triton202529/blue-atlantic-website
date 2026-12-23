import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import PlatformLogo from "@/components/PlatformLogo";
import {
  researchAreas,
  systemTypes,
  technologyFocusAreas,
  triton,
} from "@/lib/divisions";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getPlatform } from "@/lib/platforms";

export const metadata: Metadata = buildPageMetadata({
  title: "Technology",
  description:
    "Blue Atlantic Technologies is the technology division of Blue Atlantic Inc. Triton Labs is its research and development division, where the TRITON internal research system is developed.",
  path: "/technology",
});

const researchThemes = [
  {
    title: "Computational research",
    description:
      "Using computation and data analysis to examine questions that are hard to answer by inspection.",
  },
  {
    title: "Intelligent systems",
    description:
      "Studying how machine learning and automation can support analysis and decisions.",
  },
  {
    title: "Experimental technology",
    description:
      "Testing ideas in a research setting before anyone relies on them.",
  },
];

const direction = [
  {
    title: "Strengthen the platforms",
    description:
      "Carry platforms in development toward readiness, and maintain the ones already available.",
  },
  {
    title: "Build shared foundations",
    description:
      "Develop engineering practices and infrastructure that more than one product can rely on.",
  },
  {
    title: "Keep research honest",
    description:
      "Treat research as research until it has been proven, and say so.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageIntro
        kicker="Technology division of Blue Atlantic Inc."
        title="Blue Atlantic Technologies"
        lead="Building technology for a connected future: digital platforms, software infrastructure, intelligent systems and applied research."
        className="tech-surface"
      />

      <section
        id="blue-atlantic-technologies"
        className="section tone-white"
        aria-labelledby="engineering-title"
      >
        <div className="shell split split--sticky">
          <div>
            <p className="kicker !text-[var(--tech)]">Engineering</p>
            <h2 id="engineering-title" className="h-section">
              Engineering and platform development
            </h2>
            <p className="lead">
              The division develops the technology behind Blue Atlantic&rsquo;s platforms and
              supports the company&rsquo;s research through Triton Labs.
            </p>
            <p className="prose">
              The same engineering discipline applies to systems built for organizations with
              real operational problems to solve.
            </p>
          </div>
          <div>
            <h3 className="h-item mb-6">What we build</h3>
            <div className="rows">
              {systemTypes.map((item) => (
                <div key={item.title} className="row">
                  <h4 className="font-semibold">{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section tech-surface" aria-labelledby="focus-title">
        <div className="shell split">
          <div>
            <p className="kicker">Technical focus</p>
            <h2 id="focus-title" className="h-section">
              Areas of focus
            </h2>
            <p className="lead">
              These describe what the division works on. They are not a list of commercially
              available services.
            </p>
          </div>
          <ol className="spec">
            {technologyFocusAreas.map((area, index) => (
              <li key={area.title}>
                <span className="mono" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="triton-labs" className="section tone-lab on-dark" aria-labelledby="labs-title">
        <div className="shell">
          <p className="kicker">Research and development division of Blue Atlantic Technologies</p>
          <div className="page-intro__grid">
            <h2 id="labs-title" className="h-display">
              Triton Labs
            </h2>
            <p className="lead !mt-0">
              Research. Intelligence. Innovation. Triton Labs pursues long-term technical
              work on intelligent systems, computational methods and machine learning.
            </p>
          </div>

          <div className="rows mt-16">
            {researchThemes.map((theme) => (
              <div key={theme.title} className="row">
                <h3 className="h-item">{theme.title}</h3>
                <p>{theme.description}</p>
              </div>
            ))}
          </div>

          <div className="split mt-20">
            <div>
              <h3 className="h-item">Research areas</h3>
              <p className="fine mt-3">
                Triton Labs is a research division. It does not provide investment
                management, brokerage or financial advisory services.
              </p>
            </div>
            <ol className="lab-index !mt-0">
              {researchAreas.map((area, index) => (
                <li key={area}>
                  <span className="mono" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {area}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section tone-ink on-dark" aria-labelledby="triton-title">
        <div className="shell split split--even items-start">
          <div>
            <p className="kicker !text-[var(--cyan)]">Internal research initiative</p>
            <h2 id="triton-title" className="h-section">
              {triton.name}
            </h2>
            <p className="lead">{getPlatform("triton").description}</p>
            <div className="mt-10 max-w-[20rem]">
              <PlatformLogo id="triton" />
            </div>
          </div>
          <div>
            <dl className="record !mt-0">
              {triton.record.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="fine mt-6">{getPlatform("triton").note}</p>
          </div>
        </div>
      </section>

      <section className="section tone-paper" aria-labelledby="direction-title">
        <div className="shell split">
          <div>
            <p className="kicker">Long-term direction</p>
            <h2 id="direction-title" className="h-section">
              Where the technology work is heading
            </h2>
          </div>
          <div className="rows">
            {direction.map((item) => (
              <div key={item.title} className="row">
                <h3 className="h-item">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="collaborate-title">
        <div className="shell split">
          <h2 id="collaborate-title" className="h-section">
            Talk to us about technology
          </h2>
          <div>
            <p className="lead !mt-0">
              If your organization has an operational problem that software could solve, or
              you want to discuss research collaboration, we are open to a conversation.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn--solid">
                Start a conversation
              </Link>
              <Link href="/companies" className="btn btn--outline">
                View platforms
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
