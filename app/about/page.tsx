import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import PlatformExplorer from "@/components/PlatformExplorer";
import SiteFigure from "@/components/SiteFigure";
import { coastlineArtworkEvening, soufriereEveningPhoto } from "@/lib/images";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Blue Atlantic Inc. is a Caribbean-born enterprise group. Read about its vision, approach, corporate structure and Caribbean identity.",
  path: "/about",
});

const approach = [
  {
    title: "Long-term thinking",
    description:
      "We favor durable platforms and capabilities over short-term or speculative ventures.",
  },
  {
    title: "Disciplined development",
    description:
      "Each initiative is developed with attention to governance, operational clarity and sustainable execution.",
  },
  {
    title: "Responsible innovation",
    description:
      "We describe what is available, what is still being built and what is research, and we keep them separate.",
  },
  {
    title: "Technology-enabled growth",
    description:
      "Software and data are how we intend to solve operational problems and extend what a business can do.",
  },
  {
    title: "Strategic business development",
    description:
      "New areas are taken on where they connect to real regional needs and to the capabilities we are building.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About Blue Atlantic"
        title="Building with Purpose. Thinking Long Term."
        lead="Blue Atlantic Inc. is a Caribbean-born enterprise group building platforms, technology and research capability with a long view."
      />

      <section className="section tone-paper" aria-labelledby="who-title">
        <div className="shell split">
          <h2 id="who-title" className="h-section">
            Who we are
          </h2>
          <div>
            <p className="statement">
              A group that builds its own platforms and the technology underneath them.
            </p>
            <div className="prose">
              <p>
                Blue Atlantic Inc. develops businesses and capabilities in financial
                technology and oversight, digital commerce, workforce technology,
                productivity applications and technology research.
              </p>
              <p>
                The company is at an early and deliberate stage. EliteHire Pro and Sentinel
                are available today. Tropicash, Tropicart and Talkledger are in development.
                TRITON is an internal research system.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-navy on-dark" aria-labelledby="vision-title">
        <div className="shell">
          <p className="kicker">Our vision</p>
          <h2 id="vision-title" className="h-page max-w-[18em]">
            To build a diversified and enduring Caribbean enterprise group.
          </h2>
          <p className="lead">
            This is the ambition that guides our decisions. It describes where we intend to
            go, not where we claim to be today.
          </p>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="approach-title">
        <div className="shell split split--sticky">
          <h2 id="approach-title" className="h-section">
            Our approach
          </h2>
          <div className="rows">
            {approach.map((item) => (
              <div key={item.title} className="row">
                <h3 className="h-item">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-mist" aria-labelledby="structure-title">
        <div className="shell split">
          <div>
            <h2 id="structure-title" className="h-section">
              Corporate structure
            </h2>
            <p className="lead">
              Divisions, platforms and research are distinct things, and we treat them that
              way.
            </p>
            <div className="link-row">
              <Link href="/technology" className="arrow-link">
                Technology and research <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <ul className="org">
            <li>
              <div className="org__node">
                <strong>Blue Atlantic Inc.</strong>
                <span>The enterprise group</span>
              </div>
              <ul>
                <li>
                  <div className="org__node">
                    <strong>Blue Atlantic Technologies</strong>
                    <span>Technology division</span>
                  </div>
                  <ul>
                    <li>
                      <div className="org__node">
                        <strong>Triton Labs</strong>
                        <span>Research and development division</span>
                      </div>
                      <ul>
                        <li>
                          <div className="org__node">
                            <strong>TRITON</strong>
                            <span>Internal research and intelligence system</span>
                          </div>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="shell mt-16">
          <h3 className="h-item">The platform portfolio</h3>
          <p className="fine mt-2 mb-6">
            Platforms are products and systems, not corporate divisions.
          </p>
          <PlatformExplorer />
        </div>
      </section>

      <section className="section tone-paper" aria-labelledby="identity-title">
        <div className="shell">
          <div className="split mb-12">
            <h2 id="identity-title" className="h-section">
              Caribbean identity
            </h2>
            <div className="prose !mt-0">
              <p>
                Blue Atlantic is Caribbean-born. The region shapes which problems we take on:
                moving money, reaching customers, finding work and keeping accountable
                records.
              </p>
              <p>
                We want the systems we build to be shaped by local context and held to the
                standard expected of serious institutions anywhere.
              </p>
            </div>
          </div>
          <SiteFigure image={coastlineArtworkEvening} sizes="100vw" band />
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="forward-title">
        <div className="shell split split--even items-center">
          <SiteFigure image={soufriereEveningPhoto} sizes="(max-width: 62rem) 100vw, 40rem" />
          <div>
            <h2 id="forward-title" className="h-section">
              Looking forward
            </h2>
            <div className="prose">
              <p>
                Our direction is to strengthen what we have: bring platforms in development
                toward readiness, deepen research through Triton Labs and take on new areas
                only where we can build them well.
              </p>
              <p>
                Some capabilities described on this site remain subject to technical work,
                operational readiness and applicable approvals before they can be offered.
              </p>
            </div>
            <div className="actions">
              <Link href="/contact" className="btn btn--solid">
                Contact Blue Atlantic
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
