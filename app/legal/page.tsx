import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import {
  calibishieCoast,
  hampsteadBeach,
  indianRiver,
  pointeBaptiste,
} from "@/lib/images";
import { buildPageMetadata } from "@/lib/page-metadata";
import {
  contactEmail,
  contactHref,
  legalLastUpdated,
  legalLastUpdatedDisplay,
  whatsappDisplay,
  whatsappHref,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Legal information",
  description:
    "Terms of use, privacy notice, intellectual property, platform disclosures and photograph attribution for the Blue Atlantic Inc. corporate website.",
  path: "/legal",
});

const legalSections = [
  {
    id: "about-this-page",
    title: "About this page",
    paragraphs: [
      "This page provides legal information for the Blue Atlantic Inc. corporate website. It describes how this website may be used, how information is handled, and the limits of the material published here.",
      "These notices apply to the corporate website. They do not replace any separate terms, privacy notices or service agreements that may apply to a Blue Atlantic platform or to a client engagement.",
    ],
  },
  {
    id: "informational-website",
    title: "Informational website",
    paragraphs: [
      "This website is provided for general informational purposes. It describes Blue Atlantic Inc., its platforms, systems, technology capabilities, and development direction. Nothing on this website creates a contract, guarantee, offer, or professional advisory relationship.",
      "Website content is not a commitment to provide any product, service, partnership or investment. Any later engagement would require a separate agreement.",
    ],
  },
  {
    id: "permitted-use",
    title: "Permitted website use",
    paragraphs: [
      "You may view this website and use its public contact channels for lawful informational or business inquiries. You may share links to public pages.",
      "You may not interfere with the website, attempt to gain unauthorized access, introduce malware, scrape the website in a way that degrades service, impersonate Blue Atlantic Inc., or use the website content in a misleading or unlawful way.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    paragraphs: [
      "Blue Atlantic Inc. names, branding, company logos, original website content, platform descriptions, and related corporate materials are owned by Blue Atlantic Inc. unless otherwise stated. Unauthorized reproduction, copying, or misuse is prohibited.",
      "Platform names and logos identify the respective platforms. They remain subject to the intellectual-property rights applicable to those platforms and their owners.",
      "Some photographs and other assets on this website are third-party works. Blue Atlantic Inc. does not claim exclusive ownership of those third-party assets. Required photograph credits appear in the Photograph attribution section below.",
    ],
  },
  {
    id: "accuracy-and-availability",
    title: "Accuracy and availability",
    paragraphs: [
      "Blue Atlantic Inc. aims to keep this website accurate and available. Website information may change as platforms, services and research progress. Content may be updated, corrected or withdrawn without notice.",
      "The website may be unavailable from time to time because of maintenance, hosting, network or other operational conditions. Blue Atlantic Inc. does not warrant uninterrupted or error-free access.",
    ],
  },
  {
    id: "external-links",
    title: "External websites and third-party links",
    paragraphs: [
      "This website may contain links to platforms operated by Blue Atlantic Inc. or its affiliated entities, as well as independent third-party websites and services. Linked platforms and services may maintain their own terms, privacy notices and operational policies.",
      "External destinations linked from this website include WhatsApp, Wikimedia Commons source pages, and Creative Commons license pages.",
      "Blue Atlantic Inc. does not control the content, availability or practices of independent third-party websites. A link does not constitute an endorsement of every statement or service offered by an external destination.",
    ],
  },
  {
    id: "platform-availability",
    title: "Platform availability",
    paragraphs: [
      "This website showcases Blue Atlantic platforms at different stages of development and availability. Individual platform availability is determined by the current approved classification published on the Platforms page.",
      "EliteHire Pro and Sentinel are classified as available now. Talkledger is classified as ready for launch but is not yet publicly available for download. Tropicash and Tropicart are classified as in development. TRITON is classified as research and development.",
      "Descriptions of Tropicash, Tropicart, EliteHire Pro, TRITON, Sentinel, Talkledger, and other Blue Atlantic Inc. initiatives, and of the Blue Atlantic Technologies and Triton Labs divisions, are provided to explain the Blue Atlantic ecosystem and development direction. Platforms described as ready for launch, in development, or research and development are not yet publicly available. Display of a platform on this website does not mean that every displayed platform is currently operational or commercially available.",
      "Individual platforms may operate under their own terms, policies, and service agreements when launched or made publicly available.",
      "Some services, features, and platform capabilities described on this website may be in development, subject to separate approvals, technical requirements, operational readiness, or future terms before they become available.",
    ],
  },
  {
    id: "regulated-services",
    title: "No regulated financial services",
    paragraphs: [
      "Blue Atlantic Inc. does not present itself through this website as a licensed bank, brokerage firm, investment manager, or regulated financial institution. References to financial technology, payment infrastructure, financial oversight, or capital direction describe platform development and company direction only.",
    ],
  },
  {
    id: "research-and-triton",
    title: "Research, technology services and TRITON",
    paragraphs: [
      "Blue Atlantic Technologies develops custom software, digital systems and technology solutions for clients. Triton Labs is the research and development division of Blue Atlantic Technologies. Client technology services and internal research initiatives are distinct.",
      "TRITON is an internal research and intelligence system developed through Triton Labs. TRITON is not commercially available. It offers no public trading access and is not an investment, brokerage or advisory service.",
      "This website does not make claims about investment returns, regulatory approvals, financial licenses or trading performance.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy notice",
    paragraphs: [
      "This privacy notice describes the current practices of the Blue Atlantic Inc. corporate website. Separate Blue Atlantic platforms may collect and use information under their own notices if they are made available.",
      "This website does not currently include live forms, account creation, payments, user dashboards, analytics, advertising pixels, or tracking cookies. The website application does not store visitor profiles in cookies or local storage.",
      "The website is delivered through hosting infrastructure that may process technical request information in order to serve pages, maintain security and operate the service. That information can include details such as IP address, browser or device information, requested URL, date and time, and similar technical records. Blue Atlantic Inc. does not publish a retention period for those hosting records on this page.",
      "Fonts, images and other site assets are served from this website. If you follow a link to WhatsApp, a platform website, or another external service, that service may process information under its own privacy practices.",
      "If you contact Blue Atlantic Inc. by email or WhatsApp, the information you choose to provide may be used to respond to inquiries, evaluate prospective projects, discuss business and strategic partnerships, maintain relevant business communications, address website-related questions, and meet applicable legal obligations. This website does not operate a marketing database, automated customer profiling, or advertising system.",
      "How long contact information is kept depends on the nature and purpose of the communication, operational requirements, and applicable legal obligations. This notice does not set a fixed retention period.",
      "You may contact Blue Atlantic Inc. at contact@blueatlantic.co with questions about personal information you have provided, or about privacy rights that may apply to you. Requests are handled subject to applicable law and reasonable identity verification.",
      "If Blue Atlantic Inc. later adds interactive features, contact forms, analytics, or account-based services, additional privacy terms may be published.",
    ],
  },
  {
    id: "contact-communications",
    title: "Contact communications",
    paragraphs: [
      "You may voluntarily contact Blue Atlantic Inc. by email or WhatsApp. If you write to the company, Blue Atlantic Inc. will receive the information you choose to send, such as your name, email address, telephone number, organization and the content of your message.",
      "Email is handled through the company’s email service. WhatsApp is an external messaging service. Communications through email or WhatsApp may also be subject to those providers’ privacy practices.",
      "Please do not send confidential, payment or other sensitive information through these public contact channels. Sensitive information should be provided only through a secure channel specifically agreed with Blue Atlantic Inc. Ordinary email or WhatsApp is not automatically suitable for confidential financial documents or sensitive personal information.",
    ],
  },
  {
    id: "limitations",
    title: "Limitations of liability",
    paragraphs: [
      "To the extent permitted by applicable law, Blue Atlantic Inc. is not liable for losses that arise solely from reliance on informational website content, from temporary website unavailability, or from third-party websites or services linked from this website.",
      "Nothing on this page limits any liability that cannot be limited under applicable law.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Questions about this website or these notices may be sent to Blue Atlantic Inc. using the approved contact channels below.",
    ],
  },
] as const;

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
    title: "Pointe Baptiste, Dominica 001",
    image: pointeBaptiste,
    use: "About",
  },
  {
    title: "Hampstead Beach (Dominica)",
    image: hampsteadBeach,
    use: "Website photograph",
  },
];

export default function LegalPage() {
  return (
    <>
      <PageIntro
        kicker="Legal"
        title="Legal information"
        lead="Terms of use, privacy information, platform disclosures and photograph credits for this corporate website."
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
            <p className="fine legal-updated">
              Last updated:{" "}
              <time dateTime={legalLastUpdated}>{legalLastUpdatedDisplay}</time>
            </p>
            {legalSections.map((section) => (
              <section key={section.id} id={section.id} className="py-8">
                <h2 className="h-item">{section.title}</h2>
                <div className="prose !mt-3 legal-copy">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.id === "contact" ? (
                    <ul>
                      <li>
                        Blue Atlantic Inc.
                      </li>
                      <li>
                        Email:{" "}
                        <a href={contactHref}>{contactEmail}</a>
                      </li>
                      <li>
                        WhatsApp:{" "}
                        <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                          {whatsappDisplay}
                          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                        </a>
                      </li>
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
            <section id="photograph-attribution" className="py-8">
              <h2 className="h-item">Photograph attribution</h2>
              <div className="prose !mt-3 legal-copy">
                <p>
                  Some photographs on this website are used under Creative Commons licenses
                  that require attribution. Each notice below identifies the work, the
                  creator, the source, and the license. The displayed files have been resized
                  and re-encoded, and the page layout may crop them. Adaptations of works
                  licensed under CC BY-SA 3.0 remain available under that same license. Each
                  license includes the licensor&apos;s disclaimer of warranties. These notices
                  do not imply that a photographer endorses Blue Atlantic Inc.
                </p>
                <p>
                  The About page also displays Fort Shirley, Dominica, 2026, by CareAhLine,
                  published under CC0 1.0. Public attribution is not required for that work.
                  Blue Atlantic Inc. does not claim ownership of the places shown in these
                  photographs.
                </p>
              </div>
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
