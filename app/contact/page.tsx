import type { Metadata } from "next";
import Image from "next/image";
import PhotoCredit from "@/components/PhotoCredit";
import { hampsteadBeach } from "@/lib/images";
import { inquiryHref, inquiryPaths } from "@/lib/inquiries";
import { buildPageMetadata } from "@/lib/page-metadata";
import { contactEmail, contactHref } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Email Blue Atlantic about a technology project, a research project, business partnerships, institutional engagement or our platforms.",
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
            Tell us about a project, a research challenge or an opportunity to work together.
          </p>
          <a href={contactHref} className="email">
            {contactEmail}
          </a>
        </div>
        <figure className="contact-hero__media">
          <div>
            <Image
              src={hampsteadBeach.src}
              alt={hampsteadBeach.alt}
              fill
              sizes="(max-width: 62rem) 100vw, 55vw"
              preload
              style={hampsteadBeach.position ? { objectPosition: hampsteadBeach.position } : undefined}
            />
          </div>
          <figcaption>
            <PhotoCredit image={hampsteadBeach} />
          </figcaption>
        </figure>
      </section>

      <section className="section tone-white" aria-labelledby="paths-title">
        <div className="shell">
          <h2 id="paths-title" className="h-section">
            What can we help with?
          </h2>
          <ul className="paths paths--detailed">
            {inquiryPaths.map((path) => (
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
          <p className="fine mt-10">
            Each link opens your email application with the subject filled in. If nothing
            opens, write to {contactEmail}. Please say who you are, the organization you
            represent if any, and what you would like to discuss.
          </p>
        </div>
      </section>
    </>
  );
}
