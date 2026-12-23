"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { brandAssets } from "@/lib/brand";
import { contactHref, mainNavLinks } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const header = headerRef.current;
    // Keep focus and assistive technology inside the open menu.
    const background = document.querySelectorAll<HTMLElement>(
      "#main-content, .site-footer"
    );
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    background.forEach((element) => (element.inert = true));
    header?.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      background.forEach((element) => (element.inert = false));
      header?.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header ref={headerRef} className="site-header">
      <div className="shell site-header__bar">
        <Link href="/" className="wordmark" onClick={() => setMenuOpen(false)}>
          <Image src={brandAssets.seal} alt="" width={48} height={48} loading="eager" />
          Blue Atlantic
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {mainNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a href={contactHref} className="btn btn--line" aria-label="Connect by email">
            Connect
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d={menuOpen ? "M4 4l10 10M14 4L4 14" : "M2 6h14M2 12h14"}
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Primary">
          <div className="shell">
            <ul>
              {mainNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={contactHref} className="btn btn--light" aria-label="Connect by email">
              Connect
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
