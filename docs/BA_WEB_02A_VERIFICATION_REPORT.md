# BA-WEB-02A: Institutional website redesign

**Classification: `BA_WEB_02A_CERTIFIED_PENDING_OWNER_ACCEPTANCE`**

Owner visual acceptance has **not** been given. Nothing was merged or released to production.

## 1. Repository

| Item | Value |
| --- | --- |
| Repository | `triton202529/blue-atlantic-website` (public) |
| Baseline | `ba-web-02-corporate-portfolio` at `3a878c4723cfd5e435a5bbf924ae2ca9e85308db` (unchanged) |
| Development branch | `ba-web-02a-corporate-redesign` |
| Implementation commit | `5f6ba886836b6b4715c53533675f0a5ad75088be` |
| Protected `main` | `a82e59573d0d1da4426bac8b1f6acaf26b522cf6` (unchanged) |
| Production | Latest Vercel production deployment is still `a82e595` |
| Preview (implementation commit) | https://blue-atlantic-website-82nclyu6u-arkim-wallaces-projects.vercel.app |

The preview deployed successfully and is marked Preview, not Production. It requires Vercel sign-in, so its pages
were not inspected remotely. All browser checks ran against a local production build of the same code.

## 2. Design summary

- One editorial design system in `app/globals.css`: midnight navy, Atlantic blue, white, warm off-white, pale
  blue-gray, slate and restrained gold. Schibsted Grotesk with Geist Mono for technical labels.
- Card grids replaced by split layouts, ruled lists, dividers and type hierarchy.
- Three identities: Blue Atlantic Inc. (navy, editorial), Blue Atlantic Technologies (pale engineering grid),
  Triton Labs (dark with restrained cyan).
- Platform data has a single source, `lib/platforms.ts`, so statuses and links cannot drift between pages.

## 3. Pages

| Page | Summary |
| --- | --- |
| Home `/` | Hero, corporate introduction, areas of business, six-platform ledger, Technologies, Triton Labs, Caribbean vision, partnerships, footer |
| About `/about` | Who we are, vision, approach, corporate structure with compact platform explorer, Caribbean identity, looking forward |
| Platforms `/companies` | Grouped as Available Now, In Development / Coming Soon, and Research and Development |
| Technology `/technology` | Introduction, engineering, technical focus, Triton Labs, TRITON, long-term direction, contact |
| Contact `/contact` | Email only (`contact@blueatlantic.co`), five inquiry types, no form or backend |
| Legal `/legal` | Legal section text unchanged; introduction reworded; section index added |
| 404 | New |

## 4. Branding, portfolio and hierarchy

- The official circular seal is the header and footer mark. No logo was redrawn or recolored. Plates trim empty
  background only. Talkledger has no approved logo and is set as text.
- Hierarchy shown: Blue Atlantic Inc. > Blue Atlantic Technologies > Triton Labs > TRITON. No "parent company" wording.

| Platform | Status | External link |
| --- | --- | --- |
| Tropicash | In Development | none |
| Tropicart | In Development | https://tropicart.pages.dev (pre-launch site) |
| EliteHire Pro | Available Now | https://elitehirepro.co/ |
| Talkledger | In Development | none |
| Sentinel | Available Now | https://sentinel-xi-seven.vercel.app/ |
| TRITON | Research & Development | none |

### Changes from BA-WEB-02 wording

- Tropicash, Tropicart and Talkledger now share the label "In Development" (previously mixed with "Coming Soon").
- TRITON moved from the badge "Intelligence System" to "Research & Development", described as an internal research
  and intelligence system. The earlier "trading" framing was dropped.
- "Parent company" was removed. The site uses "enterprise group".
- A second email address that `lib/site.ts` defined but never displayed was removed.

## 5. Verification results

| Check | Result |
| --- | --- |
| TypeScript (`tsc --noEmit`) | Pass |
| ESLint | Pass |
| Production build | Pass, 13 static pages, same routes as baseline |
| Unit, integration, end-to-end tests | None exist in the project. None were run. |
| Layout at 320, 375, 390, 768, 1024, 1440, 1920 px on 7 routes | 49 combinations, 0 problems (overflow, clipping, images, headings, touch targets) |
| Console errors | 0 |
| Automated accessibility (axe-core at 390 and 1440 px) | 0 violations |
| Keyboard and interaction | Skip link, visible focus, mobile menu (Escape, inert background), platform tabs, reduced motion: pass |
| Links and assets (28 checked, including anchors, external links, favicons, social image) | All resolve |
| Metadata | Title, description, canonical and Open Graph present on the six content pages |
| Search indexing | Preview build: `robots.txt` disallows all and six content pages send `noindex, nofollow`. Production build: indexable. |
| Copy regression | Platform capability claims traced to BA-WEB-02 text |
| Secret and local-path scan of added code | No findings |

Browser checks used headless Microsoft Edge. The audit scripts are not committed.

### Defects found during verification and fixed

Tropicart lockup clipped; hero image barely visible on mobile; two adjacent dark sections; status label wrapping;
footer email overflowing at 320 px; contact email tap target under 44 px; brand name repeated in the 404 title;
hero image label hidden under the overlay; awkward About headline break.

## 6. Screenshots

- After: `docs/ba-web-02a-screenshots/` (desktop 1440 px and mobile 390 px, full page)
- Before: `docs/ba-web-02-screenshots/` (Home, About, Platforms, Technology) and
  `docs/ba-web-02a-screenshots/before/` (Contact)

## 7. Known limitations

- Not tested in Safari or Firefox, on physical devices, or with a screen reader. No performance score was measured.
- No origin or license record exists for the coastline artwork. See `BA_WEB_02A_IMAGE_SOURCES.md`.
- Capital and Newsroom routes do not exist in the baseline, so none were carried over.
- Some unused files remain in `public/`.

## 8. Open items for the owner

- The removed images showed an office with invented business figures, a staffed reception and a support centre.
  They are gone from this branch but remain on `main` and therefore on the production site until a release.
- The address removed in section 4 is still in `main` and in the public repository history.

## 9. Owner acceptance checklist

- [ ] Overall look meets the 9/10 target on desktop and mobile
- [ ] Coastline artwork origin and use confirmed
- [ ] Saint Lucia photography is the right regional choice
- [ ] The six "What we build" system types on Technology are work you offer
- [ ] Platform statuses and descriptions are accurate, including the TRITON wording
- [ ] "Enterprise group" is the preferred term
- [ ] Release to production authorized (separate instruction required)
