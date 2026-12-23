import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import SiteFigure from "@/components/SiteFigure";
import StatusLabel from "@/components/StatusLabel";
import { researchAreas, technologyFocusAreas, triton } from "@/lib/divisions";
import { coastlineArtwork, pitonsPhoto } from "@/lib/images";
import { getPlatform, platforms, type PlatformId } from "@/lib/platforms";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const businessAreas: ReadonlyArray<{
  title: string;
  description: string;
  platforms: readonly PlatformId[];
}> = [
  {
    title: "Financial technology and oversight",
    description:
      "Wallet and payment infrastructure under development, and financial oversight and record keeping available today.",
    platforms: ["tropicash", "sentinel"],
  },
  {
    title: "Digital commerce",
    description:
      "A Caribbean marketplace under development to connect buyers with sellers across the region.",
    platforms: ["tropicart"],
  },
  {
    title: "Workforce technology",
    description:
      "Job discovery, structured hiring and employer tools for Caribbean employers and job seekers.",
    platforms: ["elitehire-solutions"],
  },
  {
    title: "Productivity applications",
    description:
      "Voice recording, transcription and organized audio notes, under development.",
    platforms: ["talkledger"],
  },
  {
    title: "Technology and research",
    description:
      "Software engineering, intelligent systems and applied research through Blue Atlantic Technologies and Triton Labs.",
    platforms: ["triton"],
  },
];

const engagements = [
  "Business conversations",
  "Strategic relationships",
  "Technology collaboration",
  "Platform inquiries",
  "Partnership discussions",
];

export default function HomePage() {
  return (
    <>
      <section className="hero on-dark">
        <div className="hero__media">
          <Image
            src={coastlineArtwork.src}
            alt={coastlineArtwork.alt}
            fill
            sizes="100vw"
            preload
          />
          <p className="image-note">{coastlineArtwork.note}</p>
        </div>
        <div className="shell hero__content">
          <p className="kicker !text-[var(--gold-light)]">Blue Atlantic Inc.</p>
          <h1 className="h-display">Building the Future of Caribbean Enterprise.</h1>
          <p className="lead">
            Blue Atlantic builds businesses, technology and enterprise infrastructure for the
            Caribbean and beyond.
          </p>
          <div className="actions">
            <Link href="/companies" className="btn btn--light">
              Explore Our Platforms
            </Link>
            <Link href="/about" className="btn btn--line">
              About Blue Atlantic
            </Link>
          </div>
        </div>
      </section>

      <section className="section tone-paper" aria-labelledby="intro-title">
        <div className="shell split">
          <div>
            <p className="kicker">Who we are</p>
            <h2 id="intro-title" className="h-section">
              A Caribbean-born enterprise group, built for the long term.
            </h2>
          </div>
          <div>
            <p className="statement">
              Blue Atlantic develops businesses, platforms, technology and strategic
              capabilities with a long horizon.
            </p>
            <div className="prose">
              <p>
                The work today centers on a portfolio of software platforms, a technology
                division and a dedicated research and development division.
              </p>
              <p>
                Some platforms are available now, others are still being built, and one is an
                internal research system. We state which is which.
              </p>
            </div>
            <div className="link-row">
              <Link href="/about" className="arrow-link">
                Read about the company <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="areas-title">
        <div className="shell split split--sticky">
          <div>
            <p className="kicker">Areas of business</p>
            <h2 id="areas-title" className="h-section">
              Where we are building.
            </h2>
          </div>
          <div className="rows">
            {businessAreas.map((area) => (
              <div key={area.title} className="row row--three">
                <h3 className="h-item">{area.title}</h3>
                <p>{area.description}</p>
                <div className="row__aside">
                  {area.platforms.map((id) => (
                    <Link key={id} href={`/companies#${id}`}>
                      {getPlatform(id).name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-paper" aria-labelledby="portfolio-title">
        <div className="shell">
          <div className="split mb-12">
            <div>
              <p className="kicker">Platform portfolio</p>
              <h2 id="portfolio-title" className="h-section">
                Six platforms, each at its own stage.
              </h2>
            </div>
            <div className="self-end">
              <p className="lead !mt-0">
                Two are available now, three are in development and one is an internal
                research system.
              </p>
              <div className="link-row">
                <Link href="/companies" className="arrow-link">
                  Explore all platforms <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          <ul className="rows">
            {platforms.map((platform) => (
              <li key={platform.id} className="ledger__row">
                <div className="ledger__logo">
                  <PlatformLogo id={platform.id} />
                </div>
                <div>
                  <h3 className="h-item">{platform.name}</h3>
                  <p>{platform.summary}</p>
                </div>
                <div className="ledger__meta">
                  <StatusLabel status={platform.status} />
                  {platform.status === "available" && platform.link ? (
                    <a
                      href={platform.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arrow-link"
                    >
                      {platform.link.label} <span aria-hidden="true">&#8599;</span>
                    </a>
                  ) : (
                    <Link href={`/companies#${platform.id}`} className="arrow-link">
                      About {platform.name} <span aria-hidden="true">&rarr;</span>
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tech-surface" aria-labelledby="tech-title">
        <div className="shell split split--even">
          <div>
            <p className="kicker">Blue Atlantic Technologies</p>
            <h2 id="tech-title" className="h-section">
              Engineering the Systems Behind Tomorrow.
            </h2>
            <p className="lead">
              The technology division of Blue Atlantic Inc. develops the software platforms,
              digital infrastructure and technical capabilities behind the company&rsquo;s
              work.
            </p>
            <div className="link-row">
              <Link href="/technology#blue-atlantic-technologies" className="arrow-link">
                Explore our technology <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <ol className="spec">
            {technologyFocusAreas.slice(0, 4).map((area, index) => (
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

      <section className="section tone-lab on-dark" aria-labelledby="labs-title">
        <div className="shell split split--even">
          <div>
            <p className="kicker">Triton Labs</p>
            <h2 id="labs-title" className="h-section">
              Research. Intelligence. Innovation.
            </h2>
            <p className="lead">
              Triton Labs is the dedicated research and development division of Blue Atlantic
              Technologies. It studies how computation, data and machine learning can be
              applied to complex, real-world problems.
            </p>
            <div className="link-row">
              <Link href="/technology#triton-labs" className="arrow-link">
                About Triton Labs <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="h-item">{triton.name}</h3>
            <p className="fine mt-2">
              One example of the division&rsquo;s internal research and development.
            </p>
            <dl className="record !mt-6">
              {triton.record.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="fine mt-5">
              Research areas include {researchAreas.slice(0, 3).join(", ").toLowerCase()} and
              data engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="section tone-paper" aria-labelledby="vision-title">
        <div className="shell split split--even items-center">
          <div>
            <p className="kicker">Caribbean vision</p>
            <h2 id="vision-title" className="h-section">
              Caribbean Roots. Broader Possibilities.
            </h2>
            <div className="prose">
              <p>
                Blue Atlantic starts with the region it knows: how people and businesses pay,
                trade, hire and keep records.
              </p>
              <p>
                Our ambition is to build capabilities that answer Caribbean needs first and
                can serve wider markets over time.
              </p>
            </div>
          </div>
          <SiteFigure image={pitonsPhoto} sizes="(max-width: 62rem) 100vw, 40rem" />
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="engage-title">
        <div className="shell split">
          <div>
            <p className="kicker">Partnerships and engagement</p>
            <h2 id="engage-title" className="h-section">
              Work with Blue Atlantic.
            </h2>
            <p className="lead">
              We welcome serious conversations from businesses, institutions and potential
              partners.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn--solid">
                Contact Blue Atlantic
              </Link>
            </div>
          </div>
          <ul className="rows plain-list !mt-0 self-end">
            {engagements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
