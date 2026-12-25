import type { Metadata } from "next";
import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import StatusLabel from "@/components/StatusLabel";
import { inquiryHref, technologyProjectHref } from "@/lib/inquiries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getPlatform, type Platform } from "@/lib/platforms";

export const metadata: Metadata = buildPageMetadata({
  title: "Platforms",
  description:
    "Blue Atlantic’s portfolio of platforms, products and intelligent systems. EliteHire Pro and Sentinel are available now. Talkledger is ready for launch and is not yet publicly available for download. Tropicash and Tropicart are in development. TRITON is an internal research system.",
  path: "/companies",
});

function Product({ platform }: { platform: Platform }) {
  return (
    <article
      id={platform.id}
      className={`product product--${platform.status}`}
      aria-labelledby={`${platform.id}-name`}
    >
      <div className="product__logo">
        <PlatformLogo id={platform.id} />
      </div>
      <div className="product__body">
        <StatusLabel status={platform.status} />
        <h3 id={`${platform.id}-name`} className="product__name">
          {platform.name}
        </h3>
        <p className="product__category">{platform.portfolioCategory ?? platform.category}</p>
        <p className="product__summary">{platform.summary}</p>

        <h4>
          {platform.status === "ready"
            ? "Key features"
            : platform.status === "development"
              ? "Planned capabilities"
              : "Capabilities"}
        </h4>
        <ul className="ticks">
          {platform.capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {platform.note ? <p className="product__note">{platform.note}</p> : null}

        <div className="product__action">
          {platform.link ? (
            <a
              href={platform.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                platform.status === "available" ? "btn btn--solid" : "btn btn--outline"
              }
            >
              {platform.link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function TalkledgerShowcase({ platform }: { platform: Platform }) {
  return (
    <article
      id={platform.id}
      className="talkledger-showcase"
      aria-labelledby={`${platform.id}-name`}
    >
      <div className="talkledger-showcase__identity">
        <div className="talkledger-showcase__logo">
          <PlatformLogo id={platform.id} />
        </div>
        <StatusLabel status={platform.status} />
        <h3 id={`${platform.id}-name`} className="product__name">
          {platform.name}
        </h3>
        <p className="product__category">{platform.portfolioCategory ?? platform.category}</p>
      </div>
      <div className="talkledger-showcase__detail">
        <p className="product__summary">{platform.description}</p>
        <h4>Key features</h4>
        <ul className="ticks ticks--columns">
          {platform.capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {platform.note ? <p className="product__note">{platform.note}</p> : null}
      </div>
    </article>
  );
}

export default function PlatformsPage() {
  const triton = getPlatform("triton");

  return (
    <>
      <section className="masthead masthead--compact tone-ink on-dark" aria-labelledby="page-title">
        <div className="shell">
          <p className="kicker">Platforms</p>
          <h1 id="page-title" className="h-page max-w-[18em]">
            A Portfolio Built for <span className="headline-keep">Real-World</span> Opportunity.
          </h1>
          <p className="lead platforms-lead">
            Discover the platforms, products and intelligent systems developed by Blue Atlantic to
            address real-world challenges and create new opportunities.
          </p>
          <nav aria-label="Portfolio by status">
            <ul className="jump">
              <li>
                <a href="#available">Available now</a>
              </li>
              <li>
                <a href="#ready-for-launch">Ready for launch</a>
              </li>
              <li>
                <a href="#in-development">In development</a>
              </li>
              <li>
                <a href="#research">Internal research</a>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      <section id="available" className="section tone-white" aria-labelledby="available-title">
        <div className="shell">
          <h2 id="available-title" className="kicker">
            Available now
          </h2>
          <div className="products products--two">
            <Product platform={getPlatform("elitehire-solutions")} />
            <Product platform={getPlatform("sentinel")} />
          </div>
        </div>
      </section>

      <section
        id="ready-for-launch"
        className="section section--tight tone-mist"
        aria-labelledby="ready-title"
      >
        <div className="shell">
          <h2 id="ready-title" className="kicker">
            Ready for launch
          </h2>
          <p className="fine mb-10">
            Talkledger is ready for launch and is not yet publicly available for download.
          </p>
          <TalkledgerShowcase platform={getPlatform("talkledger")} />
        </div>
      </section>

      <section
        id="in-development"
        className="section tone-paper"
        aria-labelledby="development-title"
      >
        <div className="shell">
          <h2 id="development-title" className="kicker">
            In development
          </h2>
          <p className="fine mb-10">
            These platforms are currently in development and are not yet commercially available.
          </p>
          <div className="products products--two">
            <Product platform={getPlatform("tropicash")} />
            <Product platform={getPlatform("tropicart")} />
          </div>
        </div>
      </section>

      <section id="research" className="section tone-lab on-dark" aria-labelledby="research-title">
        <div className="shell">
          <h2 id="research-title" className="kicker">
            Internal research and development
          </h2>
          <article id={triton.id} className="split split--even items-center" aria-labelledby="triton-name">
            <div className="max-w-[30rem]">
              <PlatformLogo id={triton.id} />
            </div>
            <div>
              <StatusLabel status={triton.status} />
              <h3 id="triton-name" className="h-section mt-3">
                {triton.name}
              </h3>
              <p className="prose !mt-4">{triton.description}</p>
              <ul className="chips" aria-label="Research uses">
                {triton.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="fine mt-6">{triton.note}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--tight tone-white" aria-labelledby="next-title">
        <div className="shell section-head">
          <div>
            <h2 id="next-title" className="h-section">
              Need something built for you?
            </h2>
            <p className="lead">
              Through Blue Atlantic Technologies, we develop custom software, digital platforms and
              intelligent systems tailored to the needs of businesses and organizations.
            </p>
          </div>
          <div className="actions !mt-0">
            <a href={technologyProjectHref} className="btn btn--solid">
              Discuss a Technology Project
            </a>
            <Link href="/technology" className="btn btn--outline">
              Explore Technology Solutions
            </Link>
            <a href={inquiryHref("Platform inquiry")} className="arrow-link">
              Ask about a platform <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
