import type { Metadata } from "next";
import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { hampsteadBeach } from "@/lib/images";
import { contactInquiryPaths, inquiryHref } from "@/lib/inquiries";
import { buildPageMetadata } from "@/lib/page-metadata";
import {
  clientSlogan,
  contactEmail,
  contactHref,
  whatsappDisplay,
  whatsappHref,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Blue Atlantic by email or WhatsApp about a technology project, a research project, business partnerships, institutional engagement or our platforms.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero tone-ink on-dark" aria-labelledby="page-title">
        <div className="contact-hero__text">
          <p className="kicker">Contact</p>
          <h1 id="page-title" className="h-page">
            Start the Conversation.
          </h1>
          <p className="lead">
            Tell us about a project, a research challenge, a business opportunity or a
            potential partnership.
          </p>
          <p className="contact-signature">{clientSlogan}</p>
          <ul className="contact-channels">
            <li>
              <p className="contact-channels__label">Email us</p>
              <a href={contactHref} className="email">
                {contactEmail}
              </a>
            </li>
            <li>
              <p className="contact-channels__label">Chat on WhatsApp</p>
              <a
                href={whatsappHref}
                className="whatsapp-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="whatsapp-link__icon" />
                <span>{whatsappDisplay}</span>
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
        <figure className="contact-hero__media">
          <div>
            <Image
              src={hampsteadBeach.src}
              alt={hampsteadBeach.alt}
              fill
              sizes="(max-width: 62rem) 100vw, 59vw"
              preload
              fetchPriority="high"
              style={hampsteadBeach.position ? { objectPosition: hampsteadBeach.position } : undefined}
            />
          </div>
        </figure>
      </section>

      <section className="section tone-white" aria-labelledby="paths-title">
        <div className="shell">
          <h2 id="paths-title" className="h-section">
            What can we help with?
          </h2>
          <ul className="paths paths--detailed">
            {contactInquiryPaths.map((path) => (
              <li key={path.id} id={path.id}>
                <h3 className="h-item">{path.title}</h3>
                <p>{path.description}</p>
                <ul className="paths__categories">
                  {path.categories.map((category) => (
                    <li key={category}>
                      <a href={inquiryHref(category)}>
                        {category} <span aria-hidden="true">&rarr;</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={path.href} className="btn btn--solid">
                  {path.cta}
                </a>
              </li>
            ))}
          </ul>
          <div className="contact-close">
            <p className="fine">
              When contacting us, please include your name, organization where applicable,
              and a brief description of your inquiry. You may also reach us directly by
              email or WhatsApp.
            </p>
            <p className="contact-close__links">
              <a href={contactHref}>Email {contactEmail}</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp {whatsappDisplay}
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
