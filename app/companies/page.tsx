import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import PlatformLogo from "@/components/PlatformLogo";
import StatusLabel from "@/components/StatusLabel";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getPlatform, type Platform, type PlatformId } from "@/lib/platforms";
import { contactHref } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Platforms",
  description:
    "The Blue Atlantic platform portfolio: EliteHire Pro and Sentinel are available now; Tropicash, Tropicart and Talkledger are in development; TRITON is an internal research system.",
  path: "/companies",
});

function Profile({ platform }: { platform: Platform }) {
  return (
    <article id={platform.id} className="profile" aria-labelledby={`${platform.id}-name`}>
      <div className="profile__logo">
        <PlatformLogo id={platform.id} />
      </div>
      <div>
        <StatusLabel status={platform.status} />
        <h3 id={`${platform.id}-name`} className="h-section mt-3">
          {platform.name}
        </h3>
        <p className="profile__category">{platform.category}</p>
        <p className="profile__body">{platform.description}</p>

        {platform.highlights ? (
          <>
            <h4 className="mt-6 font-semibold">Designed to support</h4>
            <ul className="rows plain-list--columns mt-3">
              {platform.highlights.map((item) => (
                <li key={item} className="py-2 text-[0.9375rem]">
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {platform.note ? <p className="profile__note">{platform.note}</p> : null}

        {platform.link ? (
          <div className="actions !mt-6">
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
          </div>
        ) : null}
      </div>
    </article>
  );
}

function Group({
  id,
  title,
  description,
  platformIds,
  tone,
}: {
  id: string;
  title: string;
  description: string;
  platformIds: readonly PlatformId[];
  tone: string;
}) {
  return (
    <section id={id} className={`section ${tone}`} aria-labelledby={`${id}-title`}>
      <div className="shell">
        <div className="group-head">
          <h2 id={`${id}-title`} className="kicker">
            {title}
          </h2>
          <p className="statement">{description}</p>
        </div>
        <div className="rows">
          {platformIds.map((platformId) => (
            <Profile key={platformId} platform={getPlatform(platformId)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PlatformsPage() {
  return (
    <>
      <PageIntro
        kicker="Platforms"
        title="A Portfolio Built for Real-World Opportunity."
        lead="Six platforms addressing hiring, financial records, payments, commerce, note-taking and research. Each one states where it stands."
      />

      <nav className="tone-paper" aria-label="Portfolio by status">
        <div className="shell py-10">
          <div className="status-index">
            <a href="#available">
              <strong>Available Now</strong>
              <span>EliteHire Pro, Sentinel</span>
            </a>
            <a href="#in-development">
              <strong>In Development / Coming Soon</strong>
              <span>Tropicash, Tropicart, Talkledger</span>
            </a>
            <a href="#research">
              <strong>Research and Development</strong>
              <span>TRITON</span>
            </a>
          </div>
        </div>
      </nav>

      <Group
        id="available"
        title="Available Now"
        description="Platforms you can use today through their own websites."
        platformIds={["elitehire-solutions", "sentinel"]}
        tone="tone-white"
      />

      <Group
        id="in-development"
        title="In Development / Coming Soon"
        description="Platforms still being built. They are not yet commercially available."
        platformIds={["tropicash", "tropicart", "talkledger"]}
        tone="tone-paper"
      />

      <Group
        id="research"
        title="Research and Development"
        description="Internal research, led by Triton Labs. Not offered as a commercial product."
        platformIds={["triton"]}
        tone="tone-lab on-dark"
      />

      <section className="section section--tight tone-white">
        <div className="shell split">
          <h2 className="h-section">Questions about a platform?</h2>
          <div>
            <p className="lead !mt-0">
              Write to us, or read how the platforms relate to our technology division.
            </p>
            <div className="actions">
              <a href={contactHref} className="btn btn--solid">
                Email Blue Atlantic
              </a>
              <Link href="/technology" className="btn btn--outline">
                Technology and research
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
