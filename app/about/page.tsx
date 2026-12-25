import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFigure from "@/components/SiteFigure";
import { fortShirleyFromBay, pointeBaptiste } from "@/lib/images";
import { corporateInquiryHref } from "@/lib/inquiries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { platforms } from "@/lib/platforms";
import { brandSignature } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Blue Atlantic Inc. is a Caribbean-born enterprise group. Read about its vision, business philosophy, Technology and Research Structure, and Caribbean heritage.",
  path: "/about",
});

const philosophy = [
  {
    title: "Long-term thinking",
    description:
      "We favor durable businesses and capabilities over short-term or speculative ventures.",
  },
  {
    title: "Disciplined development",
    description:
      "Each initiative is developed with attention to governance, operational clarity and sustainable execution.",
  },
  {
    title: "Responsible innovation",
    description:
      "We pursue innovation with integrity, accountability and a commitment to creating lasting value.",
  },
  {
    title: "Technology-enabled growth",
    description:
      "Software and data are how we solve operational problems and extend what a business can do.",
  },
  {
    title: "Strategic development",
    description:
      "We take on new areas where they connect to real needs and to capabilities we can build well.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-hero on-dark" aria-labelledby="about-title">
        <div className="about-hero__media">
          <Image
            src={fortShirleyFromBay.src}
            alt={fortShirleyFromBay.alt}
            fill
            sizes="100vw"
            preload
            fetchPriority="high"
          />
        </div>
        <div className="shell about-hero__content">
          <p className="kicker about-hero__kicker">About Blue Atlantic</p>
          <h1 id="about-title" className="h-display">
            Building with Purpose.
            <br />
            Thinking Long Term.
          </h1>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="who-title">
        <div className="shell">
          <p className="kicker">Who we are</p>
          <h2 id="who-title" className="statement max-w-[30em]">
            A Caribbean-born enterprise group developing businesses, technology, digital
            platforms and strategic capabilities with a long-term vision.
          </h2>
          <div className="columns">
            <p>
              Blue Atlantic Inc. works across financial technology and oversight, digital
              commerce, workforce technology, productivity applications and research. It
              builds and owns its own platforms.
            </p>
            <p>
              Through Blue Atlantic Technologies, the group also develops software and
              systems for external clients, and through Triton Labs it undertakes research
              and experimental projects.
            </p>
          </div>
        </div>
      </section>

      <section className="section tone-navy on-dark" aria-labelledby="vision-title">
        <div className="shell text-center">
          <p className="kicker justify-center">Our vision</p>
          <h2 id="vision-title" className="h-page mx-auto max-w-[18em]">
            To build a diversified and enduring Caribbean enterprise group.
          </h2>
          <p className="vision-note">
            Our vision guides the businesses we develop, the technologies we create and the
            opportunities we pursue for the long term.
          </p>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="philosophy-title">
        <div className="shell">
          <p className="kicker">Business philosophy</p>
          <h2 id="philosophy-title" className="h-section">
            How we build
          </h2>
          <ol className="principles">
            {philosophy.map((item, index) => (
              <li key={item.title}>
                <span className="mono" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tone-mist" aria-labelledby="structure-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="kicker">Technology &amp; research</p>
              <h2 id="structure-title" className="h-section">
                Our Technology and Research Structure
              </h2>
            </div>
            <Link href="/technology" className="arrow-link">
              Technology and research <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <ul className="chain">
            <li>
              <div className="chain__node">
                <strong>Blue Atlantic Inc.</strong>
                <span>The enterprise group</span>
              </div>
              <ul>
                <li>
                  <div className="chain__node">
                    <strong>Blue Atlantic Technologies</strong>
                    <span>Technology division</span>
                  </div>
                  <ul>
                    <li>
                      <div className="chain__node">
                        <strong>Triton Labs</strong>
                        <span>Research and development division</span>
                      </div>
                      <ul>
                        <li>
                          <div className="chain__node">
                            <strong>TRITON</strong>
                            <span>Internal research initiative</span>
                          </div>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
          <div className="name-strip">
            <h3>Our platforms</h3>
            <ul>
              {platforms.map((platform) => (
                <li key={platform.id}>
                  <Link href={`/companies#${platform.id}`}>{platform.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="tone-paper" aria-labelledby="heritage-title">
        <div className="shell heritage">
          <SiteFigure
            image={pointeBaptiste}
            sizes="(max-width: 40rem) 22rem, (max-width: 62rem) 28rem, 36rem"
            className="heritage__photo"
            treatment="left"
          />
          <div>
            <p className="kicker">Caribbean heritage</p>
            <h2 id="heritage-title" className="h-section">
              Rooted here, looking outward
            </h2>
            <p className="heritage__signature">{brandSignature}</p>
            <div className="prose">
              <p>
                Our Caribbean heritage shapes our perspective, our ambitions and the
                opportunities we pursue. We believe the region has the talent, creativity
                and potential to build businesses and technologies that extend far beyond
                its shores.
              </p>
              <p>
                From developing digital platforms and enterprise systems to exploring
                emerging technologies through Triton Labs, Blue Atlantic is committed to
                building lasting capabilities with regional roots and a global outlook.
              </p>
            </div>
            <div className="actions">
              <a href={corporateInquiryHref} className="btn btn--solid">
                Contact Blue Atlantic
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
