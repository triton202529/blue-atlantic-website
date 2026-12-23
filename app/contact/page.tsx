import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import SiteFigure from "@/components/SiteFigure";
import { soufriereSeaPhoto } from "@/lib/images";
import { buildPageMetadata } from "@/lib/page-metadata";
import { contactEmail, contactHref } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Email Blue Atlantic about corporate matters, business partnerships, technology collaboration, platform information or institutional engagement.",
  path: "/contact",
});

const inquiries = [
  {
    title: "Corporate matters",
    description: "General questions about Blue Atlantic Inc. and its direction.",
  },
  {
    title: "Business partnerships",
    description:
      "Organizations interested in strategic partnership or regional collaboration.",
  },
  {
    title: "Technology collaboration",
    description:
      "Operational systems, automation, product development or research collaboration.",
  },
  {
    title: "Platform information",
    description:
      "Tropicash, Tropicart, EliteHire Pro, Talkledger, Sentinel and TRITON.",
  },
  {
    title: "Institutional engagement",
    description:
      "Government bodies, institutions and enterprise organizations exploring structured engagement.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Start the Conversation."
        lead="We welcome inquiries about corporate matters, partnerships, technology and our platforms."
      />

      <section className="section tone-paper" aria-labelledby="email-title">
        <div className="shell split">
          <h2 id="email-title" className="h-section">
            Write to us
          </h2>
          <div>
            <a href={contactHref} className="email">
              {contactEmail}
            </a>
            <p className="prose">
              Email is the official channel for Blue Atlantic. Tell us who you are, the
              organization you represent if any, and what you would like to discuss.
            </p>
            <div className="actions">
              <a href={contactHref} className="btn btn--solid">
                Email Blue Atlantic
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="inquiries-title">
        <div className="shell split split--sticky">
          <h2 id="inquiries-title" className="h-section">
            What to write about
          </h2>
          <div className="rows">
            {inquiries.map((item) => (
              <div key={item.title} className="row">
                <h3 className="h-item">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="shell mt-20">
          <SiteFigure image={soufriereSeaPhoto} sizes="100vw" band />
        </div>
      </section>
    </>
  );
}
