import type { Metadata } from "next";
import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import {
  developmentProcess,
  industrySectors,
  researchCapabilities,
  technologyCapabilities,
  tritonResearchAreas,
} from "@/lib/divisions";
import { researchProjectHref, technologyProjectHref } from "@/lib/inquiries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Technology",
  description:
    "Blue Atlantic Technologies develops custom software, digital systems and infrastructure, and business technology solutions for clients. Triton Labs undertakes research and experimental development.",
  path: "/technology",
});

const evaluation = ["Feasibility", "Research objectives", "Technical requirements"];

export default function TechnologyPage() {
  return (
    <>
      <section className="masthead tech-surface" aria-labelledby="page-title">
        <div className="shell tech-intro">
          <div>
            <p className="kicker">Blue Atlantic Technologies</p>
            <h1 id="page-title" className="h-display">
              Engineering Solutions. Creating Possibilities.
            </h1>
            <p className="lead">
              Blue Atlantic Technologies develops custom software, digital infrastructure and
              intelligent systems for businesses, institutions and organizations.
            </p>
            <p className="prose">
              We combine practical software engineering with advanced research and
              experimental development through Triton Labs.
            </p>
            <div className="actions">
              <a href={technologyProjectHref} className="btn btn--solid">
                Discuss Your Project
              </a>
              <a href={researchProjectHref} className="btn btn--outline">
                Discuss a Research Project
              </a>
            </div>
          </div>
          <nav aria-label="Capability areas" className="tracks">
            <a href="#blue-atlantic-technologies" className="tracks__build">
              <span className="mono" aria-hidden="true">
                A
              </span>
              <strong>Commercial software and systems development</strong>
              <span>Applications, operational systems and digital products for clients.</span>
            </a>
            <a href="#triton-labs" className="tracks__lab">
              <span className="mono" aria-hidden="true">
                B
              </span>
              <strong>Advanced research and experimental technology</strong>
              <span>Triton Labs: research, prototypes and hard technical problems.</span>
            </a>
          </nav>
        </div>
      </section>

      <section
        id="blue-atlantic-technologies"
        className="section tone-white"
        aria-labelledby="software-title"
      >
        <div className="shell">
          <p className="kicker !text-[var(--tech)]">For clients</p>
          <h2 id="software-title" className="h-section">
            Custom Software &amp; Systems Development
          </h2>
          <ul className="capabilities">
            {technologyCapabilities.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="industries"
        className="section tone-mist"
        aria-labelledby="industries-title"
      >
        <div className="shell">
          <p className="kicker !text-[var(--tech)]">Solutions across industries</p>
          <h2 id="industries-title" className="h-section max-w-[16em]">
            Technology for a Changing Business Landscape.
          </h2>
          <p className="lead">
            We develop technology solutions tailored to the operational needs, challenges and
            ambitions of businesses across industries.
          </p>
          <ul className="industries">
            {industrySectors.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" className="section section--tight tone-white" aria-labelledby="process-title">
        <div className="shell">
          <h2 id="process-title" className="h-section">
            From Concept to Implementation
          </h2>
          <ol className="process">
            {developmentProcess.map((step, index) => (
              <li key={step.title}>
                <span className="process__step" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="section-head mt-10 !mb-0">
            <p className="fine">
              Project scope, feasibility, delivery requirements and ongoing support are
              assessed individually.
            </p>
            <a href={technologyProjectHref} className="btn btn--solid">
              Discuss Your Project
            </a>
          </div>
        </div>
      </section>

      <section id="triton-labs" className="section tone-lab on-dark" aria-labelledby="labs-title">
        <div className="shell">
          <p className="kicker">Triton Labs</p>
          <h2 id="labs-title" className="h-display max-w-[12em]">
            Research. Experimentation. Innovation.
          </h2>
          <div className="columns columns--lab">
            <p>
              Triton Labs is the dedicated research and development division of Blue Atlantic
              Technologies.
            </p>
            <p>
              We undertake experimental projects, explore emerging technologies and develop
              intelligent systems designed to address complex real-world challenges.
            </p>
            <p>
              Through computational research, artificial intelligence, machine learning and
              structured experimentation, Triton Labs pursues new technological capabilities
              for Blue Atlantic and explores collaborative research opportunities with
              businesses, institutions and strategic partners.
            </p>
          </div>
          <h3 className="sr-only">Research and development capabilities</h3>
          <ul className="matrix">
            {researchCapabilities.map((item, index) => (
              <li key={item}>
                <span className="mono" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div id="research-projects" className="challenge">
            <div>
              <h3 className="h-section">Have a challenge that requires a new approach?</h3>
              <p className="lead">
                Triton Labs welcomes inquiries involving complex technical challenges,
                experimental concepts and research-driven technology development.
              </p>
              <p className="prose">
                Whether exploring a new idea, testing a technical hypothesis or developing an
                advanced prototype, projects are evaluated according to feasibility, research
                objectives and technical requirements.
              </p>
              <div className="actions">
                <a href={researchProjectHref} className="btn btn--cyan">
                  Discuss a Research Project
                </a>
              </div>
              <p className="fine mt-4">
                Or write to {contactEmail}. Experimental outcomes are not guaranteed, and not
                every proposal is accepted.
              </p>
            </div>
            <div>
              <h4 className="mono">Each inquiry is evaluated on</h4>
              <ul>
                {evaluation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="triton-showcase"
        className="section section--tight tone-white"
        aria-labelledby="triton-title"
      >
        <div className="shell triton-showcase">
          <div className="triton-showcase__logo">
            <PlatformLogo id="triton" />
          </div>
          <div>
            <p className="kicker !text-[var(--tech)]">An internal research example</p>
            <h2 id="triton-title" className="h-section">
              TRITON — Applied Intelligence Research
            </h2>
            <p className="lead">
              An internal research and intelligence system developed through Triton Labs,
              exploring machine learning, predictive modeling, computational analysis and
              intelligent decision-support systems.
            </p>
            <ul className="triton-areas" aria-label="TRITON research areas">
              {tritonResearchAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="fine mt-6">
              TRITON is an internal research initiative and is not commercially available. It
              offers no public trading access and is not an investment, brokerage or advisory
              service.
            </p>
            <div className="link-row">
              <Link href="/companies#triton" className="arrow-link">
                Explore TRITON on the Platforms page <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="next-invitation"
        className="section tone-navy on-dark"
        aria-labelledby="invitation-title"
      >
        <div className="shell invitation">
          <h2 id="invitation-title" className="h-section">
            Let&apos;s Build What&apos;s Next.
          </h2>
          <p className="lead">
            Whether you need a custom business system, a new digital product or an
            experimental technology solution, Blue Atlantic Technologies welcomes the
            opportunity to explore your project.
          </p>
          <div className="actions">
            <a href={technologyProjectHref} className="btn btn--light">
              Discuss a Technology Project
            </a>
            <a href={researchProjectHref} className="btn btn--line">
              Discuss a Research Project
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
