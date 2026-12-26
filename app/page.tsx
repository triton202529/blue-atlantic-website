import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import SiteFigure from "@/components/SiteFigure";
import StatusLabel from "@/components/StatusLabel";
import { commercialCapabilities, researchCapabilities } from "@/lib/divisions";
import { calibishieCoast, indianRiver } from "@/lib/images";
import { inquiryPaths, researchProjectHref, technologyProjectHref } from "@/lib/inquiries";
import { platforms } from "@/lib/platforms";
import { clientSlogan } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const activities = [
  {
    title: "Our own platforms",
    description:
      "We develop proprietary products in workforce, financial, commerce and productivity technology.",
    href: "/companies",
    link: "View platforms",
  },
  {
    title: "Technology for clients",
    description:
      "Blue Atlantic Technologies builds custom software and systems for businesses and institutions.",
    href: "/technology#blue-atlantic-technologies",
    link: "Technology solutions",
  },
  {
    title: "Research and experimentation",
    description:
      "Triton Labs pursues applied research and takes inquiries about experimental projects.",
    href: "/technology#triton-labs",
    link: "About Triton Labs",
  },
];

const businessAreas = [
  "Financial technology and oversight",
  "Digital commerce",
  "Workforce technology",
  "Productivity applications",
  "Software development",
  "Research and development",
];

const heroLead =
  "A Caribbean-born enterprise group developing businesses, technology, digital platforms and strategic capabilities.";

function HeroActions() {
  return (
    <div className="actions">
      <Link href="/companies" className="btn btn--light">
        Explore Our Platforms
      </Link>
      <a href={technologyProjectHref} className="btn btn--line">
        Discuss Your Project
      </a>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero on-dark" aria-labelledby="hero-title">
        <div className="hero__media">
          <Image
            src={calibishieCoast.src}
            alt={calibishieCoast.alt}
            fill
            sizes="100vw"
            preload
            fetchPriority="high"
          />
        </div>
        <div className="shell hero__content">
          <p className="kicker hero__kicker">Blue Atlantic Inc.</p>
          <h1 id="hero-title" className="h-display">
            Building the Future of Caribbean Enterprise.
          </h1>
          <div className="hero__desktop-copy">
            <p className="lead">{heroLead}</p>
            <HeroActions />
          </div>
        </div>
      </section>

      <section className="hero-intro on-dark" aria-label="Introduction">
        <div className="shell">
          <p className="lead">{heroLead}</p>
          <HeroActions />
        </div>
      </section>

      <section className="section section--tight tone-paper" aria-labelledby="intro-title">
        <div className="shell">
          <p className="kicker">Who we are</p>
          <h2 id="intro-title" className="statement max-w-[32em]">
            One enterprise group with three kinds of work, built for the long term.
          </h2>
          <ul className="activities">
            {activities.map((activity, index) => (
              <li key={activity.title}>
                <span className="mono" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h-item">{activity.title}</h3>
                <p>{activity.description}</p>
                <Link href={activity.href} className="arrow-link">
                  {activity.link} <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="areas">
            <h3>Areas of business</h3>
            <ul>
              {businessAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section tone-navy on-dark" aria-labelledby="services-title">
        <div className="shell commission">
          <div>
            <p className="kicker">Blue Atlantic Technologies</p>
            <h2 id="services-title" className="h-section">
              Technology Built for Your Business.
            </h2>
            <div className="prose">
              <p>
                Blue Atlantic Technologies designs and develops custom software, digital
                platforms and intelligent systems for businesses, institutions and
                organizations.
              </p>
              <p>
                From automating everyday business operations to developing complete digital
                products, we build technology around the needs of the organizations that use
                it.
              </p>
            </div>
            <div className="actions">
              <a href={technologyProjectHref} className="btn btn--light">
                Discuss Your Project
              </a>
              <Link href="/technology#blue-atlantic-technologies" className="btn btn--line">
                Explore Technology Solutions
              </Link>
            </div>
          </div>
          <ul className="commission__list">
            {commercialCapabilities.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="portfolio-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="kicker">Proprietary platforms</p>
              <h2 id="portfolio-title" className="h-section">
                Products we build and own.
              </h2>
            </div>
            <Link href="/companies" className="arrow-link">
              Explore all platforms <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <ul className="showcase">
            {platforms.map((platform) => (
              <li key={platform.id}>
                <Link href={`/companies#${platform.id}`} className="showcase__item">
                  <span className="showcase__logo" aria-hidden="true">
                    <PlatformLogo id={platform.id} />
                  </span>
                  <span className="showcase__head">
                    <span className="h-item">{platform.name}</span>
                    <StatusLabel status={platform.status} />
                  </span>
                  <span className="showcase__category">{platform.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight tone-paper" aria-labelledby="roots-title">
        <div className="shell roots">
          <div className="roots__text">
            <p className="kicker">Portsmouth, Dominica and beyond</p>
            <h2 id="roots-title" className="h-section">
              Caribbean Roots. Broader Possibilities.
            </h2>
            <p className="statement roots__statement">
              Our roots are Caribbean. Our ambition is global.
            </p>
            <p className="prose">
              Blue Atlantic is shaped by the people, communities and opportunities of the
              region. We build businesses and technology with an understanding of Caribbean
              realities and a vision that extends beyond our shores.
            </p>
          </div>
          <SiteFigure
            image={indianRiver}
            sizes="(max-width: 40rem) 15rem, 28rem"
            className="roots__river"
            treatment="right"
          />
        </div>
      </section>

      <section className="section tone-lab on-dark" aria-labelledby="labs-title">
        <div className="shell split">
          <div>
            <p className="kicker">Triton Labs</p>
            <h2 id="labs-title" className="h-section">
              Research. Experimentation. Innovation.
            </h2>
          </div>
          <div>
            <p className="lead !mt-0">
              The research and development division of Blue Atlantic Technologies. We
              undertake experimental projects, explore emerging technologies and welcome
              research inquiries from businesses, institutions and strategic partners.
            </p>
            <ul className="chips" aria-label="Research capabilities">
              {researchCapabilities.slice(0, 8).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="actions">
              <a href={researchProjectHref} className="btn btn--cyan">
                Discuss a Research Project
              </a>
              <Link href="/technology#triton-labs" className="btn btn--line">
                About Triton Labs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight tone-white" aria-labelledby="engage-title">
        <div className="shell">
          <p className="kicker">Business and partnership opportunities</p>
          <h2 id="engage-title" className="h-section">
            Work with Blue Atlantic.
          </h2>
          <ul className="paths">
            {inquiryPaths.map((path) => (
              <li key={path.id}>
                <h3 className="h-item">{path.title}</h3>
                <p>{path.description}</p>
                <a href={path.href} className="btn btn--outline">
                  {path.cta}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="brand-close tone-navy on-dark" aria-labelledby="brand-close-title">
        <div className="shell brand-close__copy">
          <h2 id="brand-close-title" className="brand-close__title">
            {clientSlogan}
          </h2>
          <p className="brand-close__text">
            We build businesses, develop technology and create opportunities that help
            people and organizations move confidently into the future.
          </p>
          <div className="actions">
            <Link href="/contact" className="btn btn--light">
              Connect with Blue Atlantic
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
