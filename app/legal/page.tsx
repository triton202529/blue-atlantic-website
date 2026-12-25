import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import {
  calibishieCoast,
  hampsteadBeach,
  indianRiver,
  pointeBaptiste,
  princeRupertBay,
} from "@/lib/images";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Legal information",
  description:
    "Legal information and disclaimers for the Blue Atlantic Inc. corporate website.",
  path: "/legal",
});

const legalSections = [
  {
    id: "informational-website",
    title: "Informational website",
    content:
      "This website is provided for general informational purposes. It describes Blue Atlantic Inc., its platforms, systems, technology capabilities, and development direction. Nothing on this website creates a contract, guarantee, offer, or professional advisory relationship.",
  },
  {
    id: "regulated-services",
    title: "No regulated financial services",
    content:
      "Blue Atlantic Inc. does not present itself through this website as a licensed bank, brokerage firm, investment manager, or regulated financial institution. References to financial technology, payment infrastructure, financial oversight, or capital direction describe platform development and company direction only.",
  },
  {
    id: "platform-information",
    title: "Platform and product information",
    content:
      "Descriptions of Tropicash, Tropicart, EliteHire Pro, TRITON, Sentinel, Talkledger, and other Blue Atlantic Inc. initiatives, and of the Blue Atlantic Technologies and Triton Labs divisions, are provided to explain the Blue Atlantic ecosystem and development direction. Platforms described as in development, Coming Soon, or research and development are not commercially available. Individual platforms may operate under their own terms, policies, and service agreements when launched or made publicly available.",
  },
  {
    id: "future-services",
    title: "Future services and approvals",
    content:
      "Some services, features, and platform capabilities described on this website may be in development, subject to separate approvals, technical requirements, operational readiness, or future terms before they become available.",
  },
  {
    id: "privacy",
    title: "Privacy and data collection",
    content:
      "This website does not currently include live forms, account creation, payments, or user dashboards. If Blue Atlantic Inc. adds interactive features, contact forms, analytics, or account-based services in the future, additional privacy terms may be published.",
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content:
      "Blue Atlantic Inc. names, branding, logos, website content, platform descriptions, and related materials are owned by Blue Atlantic Inc. unless otherwise stated. Unauthorized reproduction, copying, or misuse is prohibited.",
  },
];

const photographCredits = [
  {
    title: "Calibishie (Dominica)",
    image: calibishieCoast,
    use: "Homepage",
  },
  {
    title: "Auf dem Indian River",
    image: indianRiver,
    use: "Homepage",
  },
  {
    title: "Portsmouth (Dominica)",
    image: princeRupertBay,
    use: "Homepage",
  },
  {
    title: "Pointe Baptiste, Dominica 001",
    image: pointeBaptiste,
    use: "About",
  },
  {
    title: "Hampstead Beach (Dominica)",
    image: hampsteadBeach,
    use: "Contact",
  },
];

export default function LegalPage() {
  return (
    <>
      <PageIntro
        kicker="Legal"
        title="Legal information"
        lead="Notices and disclaimers for this website, its platform information and its technology descriptions."
      />

      <section className="section tone-white">
        <div className="shell split split--sticky">
          <nav aria-label="Legal sections">
            <ul className="legal-index">
              {legalSections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
              <li>
                <a href="#photograph-attribution">Photograph attribution</a>
              </li>
            </ul>
          </nav>
          <div className="rows">
            {legalSections.map((section) => (
              <section key={section.id} id={section.id} className="py-8">
                <h2 className="h-item">{section.title}</h2>
                <p className="prose !mt-3">{section.content}</p>
              </section>
            ))}
            <section id="photograph-attribution" className="py-8">
              <h2 className="h-item">Photograph attribution</h2>
              <p className="prose !mt-3">
                Some photographs on this website are used under Creative Commons licenses
                that require attribution. Each notice below identifies the work, the
                creator, the source, and the license. The displayed files have been resized
                and re-encoded, and the page layout may crop them. Adaptations of works
                licensed under CC BY-SA 3.0 remain available under that same license. Each
                license includes the licensor&apos;s disclaimer of warranties. These notices
                do not imply that a photographer endorses Blue Atlantic Inc.
              </p>
              <ul className="photo-attribution">
                {photographCredits.map((credit) => (
                  <li key={credit.image.src}>
                    {credit.title}. {credit.use}. Photograph by{" "}
                    <a href={credit.image.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {credit.image.author}
                    </a>
                    ,{" "}
                    <a href={credit.image.licenseUrl} target="_blank" rel="noopener noreferrer">
                      {credit.image.license}
                    </a>
                    . Resized; may be cropped.
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
