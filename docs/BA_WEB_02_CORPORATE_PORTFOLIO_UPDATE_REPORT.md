# BA-WEB-02 — Corporate Portfolio and Organizational Structure Update

**Classification: `BA_WEB_02_CERTIFIED`**
**Separate status: `OWNER_VISUAL_ACCEPTANCE_PENDING`**

This work is implemented and verified locally only. Nothing has been pushed, merged or deployed.
Production deployment requires separate owner authorization.

## 1. Repository identity

| Item | Value |
| --- | --- |
| Repository | `blue-atlantic-website` (public) |
| Remote | `https://github.com/triton202529/blue-atlantic-website.git` (matches expected) |
| Production site | `https://blueatlantic.co` (not touched) |
| Start commit | `a82e59573d0d1da4426bac8b1f6acaf26b522cf6` (matches expected baseline) |
| Working branch | `ba-web-02-corporate-portfolio` (created from the start commit) |
| Implementation commit | `664c19799a7e927ebdc63a0af606cc20e889bc9d` |
| End commit | The commit that adds this report and the screenshots, directly after the implementation commit. Use `git log -2` on the branch. |
| Working tree at start | Clean. No owner changes were discarded. |
| Framework | Next.js 16.2.10 (App Router, Turbopack), React 19, Tailwind 4, TypeScript, ESLint 9 |
| Hosting config | Not modified (no DNS, domain, or Vercel changes) |

## 2. Files changed (29 in the implementation commit)

New:

- `lib/divisions.ts` — corporate division content (Blue Atlantic Technologies, Triton Labs) and organization levels
- `lib/page-metadata.ts` — per-page metadata helper (canonical, Open Graph, Twitter)
- `components/DivisionCard.tsx`, `components/OrganizationDiagram.tsx`, `components/TritonLabsPanel.tsx`
- `components/PlatformLogoGraphic.tsx` — shared logo renderer (image, Tropicart lockup, or text wordmark)
- `components/home/HomeDivisions.tsx`
- `public/brand/ecosystem/tropicart-emblem.webp` — approved Tropicart emblem

Modified:

- Pages: `app/page.tsx`, `app/about/page.tsx`, `app/companies/page.tsx`, `app/technology/page.tsx`, `app/contact/page.tsx`, `app/legal/page.tsx`
- Styles: `app/globals.css` (platform rails generalized to six items; new lockup, text wordmark, org diagram, and status chip styles)
- Content and config: `lib/site.ts`, `lib/homepage.ts`, `lib/company-structure.ts`, `lib/ecosystem-brand.ts`, `lib/card-themes.ts`
- Components: `CompanyCard`, `CompanyStructureTable`, `EcosystemLogo`, `AboutBrandArchitecture`, `about/AboutPlatformExplorer`, `home/HomeAreaIcon`, `home/HomePlatformOverview`, `home/HomeWhatWeBuild`, `home/PlatformSelector`

Not changed: `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` (no new routes were added).

## 3. Organizational structure

Blue Atlantic Inc. (parent) → Blue Atlantic Technologies (technology division) → Triton Labs (research and development division) → TRITON (intelligent trading and market research system).

- The divisions are presented as divisions, not products or separately incorporated companies. No legal entities, reporting lines, executives or staff were invented.
- Triton Labs is labeled "Research & Development". The research areas are the eight areas supplied in the brief.
- TRITON keeps its name, status badge ("Intelligence System"), and distinct identity. Its description now states that it is developed within Triton Labs and is not a commercial product or an investment, brokerage or advisory service.
- Blue Atlantic Technologies copy is the supplied text. Its focus areas are marked as "areas of focus, not a list of commercially available services."
- Where the divisions appear: a Home section, a Platforms section, a prominent Technology page treatment with a restrained four-level organization diagram, and an About summary.

## 4. Platform descriptions and statuses

| Platform | Category | Status shown | Link |
| --- | --- | --- | --- |
| Tropicash | Financial technology | Unchanged ("In development" / "Coming Soon" as before) | none (unchanged) |
| Tropicart (new) | E-commerce and Digital Commerce | Coming Soon | "Visit Website" → `https://tropicart.pages.dev` |
| EliteHire Solutions / EliteHire Pro | Workforce technology | Available Now (unchanged) | `https://elitehirepro.co/` (unchanged) |
| TRITON | Intelligence and research | Intelligence System (unchanged badge), Triton Labs relationship line added | none |
| Sentinel | Financial oversight | Available Now (unchanged) | `https://sentinel-xi-seven.vercel.app/` (unchanged) |
| Talkledger (new) | Productivity and Intelligent Applications | Coming Soon | none (not publicly available) |

- Tropicart: the card states that it is not yet commercially operational and that shopping, payments, merchant payouts and regional shipping are not currently available.
- Talkledger: only verified capabilities are listed (voice recording; offline recording and playback; audio transcription; speaker identification through transcript speaker labels; transcript search; transcript translation; audio playback controls; recording organization and sharing). The card states that it is not yet available for public download.
- Platforms are grouped on `/companies` into "Publicly available", "In development and Coming Soon", and "Research and development systems". No status was changed without evidence.

## 5. Page changes

- **Home:** expanded "What Blue Atlantic builds" (five areas), new Blue Atlantic Technologies / Triton Labs section, six-platform overview rail with status chips, and pathways to Platforms and Technology.
- **Platforms (`/companies`):** corporate divisions section, portfolio structure table with all six platforms, and grouped cards with consistent logo, name, description, category, badge and link treatment.
- **Technology (`/technology`):** now establishes Blue Atlantic Technologies, features Triton Labs, adds the organization diagram, and adds a "From research to platforms" section. Existing capability, approach and contact sections are kept.
- **About (`/about`):** updated corporate description, two new cards ("Technology and research", "Today and tomorrow") that keep the current / in-development / long-term distinction, and a six-tab platform explorer.
- **Contact and Legal:** platform lists updated. Legal states that in-development or research platforms are not commercially available.
- **Metadata:** site description and keywords updated. Page titles, descriptions, canonical URLs, Open Graph and Twitter metadata are set through one helper. Open Graph image, site name and locale are preserved.
- **Sitemap:** unchanged, because no new routes exist. All six routes are still listed.

## 6. Brand assets used

- Tropicart: the approved emblem, copied byte-for-byte from the Tropicart website's brand assets. The wordmark is live text: "Tropi" in navy and "cart" in emerald, set in Plus Jakarta Sans ExtraBold per the Tropicart brand guidelines. No logo was generated or redrawn.
- Tropicash, EliteHire, TRITON, Sentinel and Blue Atlantic: existing site assets, unchanged.

## 7. Missing or unverified assets

- **Talkledger logo: none approved.** The Talkledger application only contains the default Expo placeholder icon, which is not an approved brand asset. Talkledger is therefore presented as a text-only wordmark, as the brief required. An approved logo should be supplied before launch.
- The Tropicart wordmark next to the emblem is built from live text in Plus Jakarta Sans, following the Tropicart brand guideline, rather than from an exported lockup image. The owner should confirm that it matches the approved lockup.

## 8. Public link verification

All requests returned HTTP 200:

- Internal routes: `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal`, `/robots.txt`, `/sitemap.xml`
- External links: `https://tropicart.pages.dev`, `https://elitehirepro.co/`, `https://sentinel-xi-seven.vercel.app/`
- External links open in a new tab with `rel="noopener noreferrer"`.
- Anchors confirmed present: `#tropicash`, `#tropicart`, `#elitehire-solutions`, `#triton`, `#sentinel`, `#talkledger` on `/companies`; `#blue-atlantic-technologies` and `#triton-labs` on `/technology`.
- `robots.txt` allows all and points to the sitemap. `sitemap.xml` lists the six public routes under `https://blueatlantic.co`.

## 9. Responsive and accessibility verification

- Widths tested on all six pages: 360, 390, 768, 1024 and 1440 px. There was no horizontal overflow on any page at any width (document width equals viewport width in all 30 combinations).
- The mobile menu opens and lists About, Platforms, Technology and Contact. The About platform selector switches tabs (including Tropicart) and shows the correct panel and links.
- Visual review covered Home, Platforms, Technology and About at desktop and mobile widths, plus Home at tablet width. No overlapping or clipped content was found.
- Accessibility checks on all six pages: exactly one `h1`, no skipped heading levels, no images without `alt`, no broken images after scrolling, and no unnamed links or buttons. Text-only wordmarks are hidden from assistive technology because the adjacent name already carries the meaning.
- No JavaScript error events were observed on any page while scrolling through it. This is a spot check, not a full browser console capture.
- Screenshots (full page): `docs/ba-web-02-screenshots/`
  - `home-desktop.png`, `home-mobile.png`
  - `platforms-desktop.png`, `platforms-mobile.png`
  - `technology-desktop.png`, `technology-mobile.png`
  - `about-desktop.png`, `about-mobile.png`

## 10. Build and test results

| Check | Result |
| --- | --- |
| `tsc --noEmit` | Pass, no errors |
| `eslint .` | Pass, no errors or warnings |
| `next build` (production) | Pass. 13 static pages generated; no new routes. |
| Automated tests | None. The repository has no test script. |

The final production build and all verification above were run against the finished code.

## 11. Protected-system integrity

- The only repository written to is the corporate website repository. Work was done on the local branch only.
- The Tropicart emblem was read from the Tropicart site's assets and copied; nothing there was changed. The Tropicart repository shows uncommitted modifications to payment-probe scripts and test artifacts. Their file timestamps predate this task, so they are not from this work.
- The Talkledger repository was only inspected for verified capabilities. It shows one untracked `eslint.config.js` that was already present.
- Tropicash, TRITON, Triton Labs, EliteHire Pro, Sentinel, shared databases, payment infrastructure and production deployments were not accessed or modified. No Triton repository was found at the expected local location, so none was read.
- No push, merge, deployment, DNS or hosting change was made. Repository visibility was not changed.

## 12. Public-repository safety

The changed content and this report were scanned for local filesystem paths, personal email addresses, credentials, API keys, Supabase details, APK links, build identifiers, private URLs and performance or strategy details. None were found in new content.

- Only `contact@blueatlantic.co` is shown publicly. The pre-existing `direct` address constant in `lib/site.ts` is not rendered anywhere on the site.
- No founder photos, biographies, personal contact details or executive names were added.
- No Triton Labs strategies, model configurations, signals, performance figures, broker information, dashboards, datasets, balances or internal reports were published.
- No release dates or commercial-availability claims were added for in-development platforms.

## 13. Outstanding limitations

1. **Local port 3003 is shadowed on the loopback address.** Another application on this workstation holds `127.0.0.1:3003` and `[::1]:3003` and serves an older copy of the site. The updated site is served by the production server on port 3003 and reachable at the machine's LAN address (for example `http://<machine-LAN-IP>:3003`). Opening `http://localhost:3003` may show the older site. That other process was not stopped. To use `localhost:3003`, close it and restart the site server.
2. The site on port 3003 is a production build (`next start`). The development server was not used for review because it blocks the page scripts when opened through a non-localhost address.
3. Full-page screenshots were captured by the browser tool's stitched capture. It sometimes drew the sticky header or left an image unpainted on the first attempt; each image was recaptured and checked.
4. No approved Talkledger logo (see section 7).
5. The Tropicash card shows "Coming Soon" on the Platforms page and "In development" on Home and About, as in the existing site. The owner may want to unify the wording.
6. Triton Labs content is intentionally limited to the approved description, research areas and status. No research methods, models or results are published.

## 14. Deployment readiness

Ready for owner review. The branch builds, passes type and lint checks, and is free of the content restrictions in the brief. Before any deployment the owner should:

- complete visual acceptance (`OWNER_VISUAL_ACCEPTANCE_PENDING`),
- confirm the Tropicart wordmark rendering and decide on a Talkledger logo,
- authorize the push, merge to the production branch, and Vercel deployment as separate steps.

No deployment has been performed.
