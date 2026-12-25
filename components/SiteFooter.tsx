import Image from "next/image";
import Link from "next/link";
import { brandAssets } from "@/lib/brand";
import { platforms } from "@/lib/platforms";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  contactEmail,
  contactHref,
  mainNavLinks,
  siteConfig,
  whatsappDisplay,
  whatsappHref,
} from "@/lib/site";

const technologyLinks = [
  { href: "/technology#blue-atlantic-technologies", label: "Software development" },
  { href: "/technology#triton-labs", label: "Triton Labs" },
  { href: "/technology#research-projects", label: "Research projects" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="wordmark">
              <Image src={brandAssets.seal} alt="" width={44} height={44} />
              Blue Atlantic Inc.
            </Link>
            <p>{siteConfig.footerDescription}</p>
          </div>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company">Company</h2>
            <ul>
              {mainNavLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-platforms">
            <h2 id="footer-platforms">Platforms</h2>
            <ul>
              {platforms.map((platform) => (
                <li key={platform.id}>
                  <Link href={`/companies#${platform.id}`}>{platform.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-technology">
            <h2 id="footer-technology">Technology</h2>
            <ul>
              {technologyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__contact">
            <h2>Contact</h2>
            <a href={contactHref} className="site-footer__email">
              {contactEmail}
            </a>
            <a
              href={whatsappHref}
              className="site-footer__whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="site-footer__whatsapp-icon" />
              <span>
                WhatsApp: <span className="site-footer__whatsapp-number">{whatsappDisplay}</span>
              </span>
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
            <ul>
              <li>
                <Link href="/legal">Legal information</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__base">
          <p>&copy; {new Date().getFullYear()} Blue Atlantic Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
