import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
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
            </ul>
          </nav>
          <div className="rows">
            {legalSections.map((section) => (
              <section key={section.id} id={section.id} className="py-8">
                <h2 className="h-item">{section.title}</h2>
                <p className="prose !mt-3">{section.content}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
