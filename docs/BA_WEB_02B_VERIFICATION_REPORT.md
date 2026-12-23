# BA-WEB-02B: Corporate website refinement

**Classification: `BA_WEB_02B_CERTIFIED_PENDING_OWNER_ACCEPTANCE`**

Owner acceptance has **not** been given. Nothing was merged or released to production.

## 1. Repository

| Item | Value |
|---|---|
| Repository | `triton202529/blue-atlantic-website` (public) |
| Baseline | `ba-web-02a-corporate-redesign` at `84fe1798b7a91cd1f641813ff36ca17de3a1609f` (unchanged) |
| Development branch | `ba-web-02b-corporate-refinement` |
| Implementation commit | `ac3542dd6481420eb2bf89703c0bcfb3afa46893` |
| Protected `main` | `a82e59573d0d1da4426bac8b1f6acaf26b522cf6` (unchanged) |
| Production | Latest Vercel production deployment is still `a82e595` |
| Vercel Preview (implementation commit) | https://blue-atlantic-website-4drhfm7n0-arkim-wallaces-projects.vercel.app |
| Local preview | http://localhost:3200, built from a clean export of the implementation commit |

The Vercel Preview deployed successfully and is marked Preview, not Production. It requires Vercel
sign-in, so its pages were not inspected remotely. All browser checks ran locally.

### Local preview identity

- Source: `git archive ac3542d` into a new temporary folder, then `npm ci` and `npm run build`
- Build ID: `jYbEjFrx6kUNIt9Mj0k9-`, confirmed present in the served page
- Other ports on this machine: **3100** serves 02A (`84fe179`); **3000** still serves the older
  BA-WEB-02 build and should not be used for review

## 2. What changed

| Page | Change |
|---|---|
| Home | Dominica hero photograph; three kinds of work; "Technology Built for Your Business." section directly after the introduction; compact platform grid; asymmetric Caribbean Roots photo section; Triton Labs; three inquiry paths |
| About | Panoramic Fort Shirley photograph; vision; business philosophy; corporate structure diagram; Cabrits heritage section. Duplicate platform descriptions removed |
| Platforms | Proprietary platforms only, grouped by status, each with purpose, capabilities and verified link |
| Technology | Client software development, project process, Triton Labs with 12 capabilities, experimental project engagement, short TRITON disclosure |
| Contact | Portsmouth photograph; technology, research and corporate paths covering all eight inquiry categories, with prefilled email subjects |

Desktop pages are shorter than in 02A: Home 6924 to 5736 px, About 5652 to 4354, Platforms 5402 to
3714, Technology 5470 to 4140, Contact 2818 to 1898.

Platform statuses and external links are unchanged. Legal page text is unchanged. No backend,
form, tracking or new contact detail was added.

### Changed files (`84fe179..ac3542d`)

- Modified: `app/page.tsx`, `app/about/page.tsx`, `app/companies/page.tsx`, `app/technology/page.tsx`,
  `app/contact/page.tsx`, `app/globals.css`, `components/SiteFigure.tsx`, `components/SiteFooter.tsx`,
  `lib/divisions.ts`, `lib/images.ts`, `lib/platforms.ts`, `lib/site.ts`
- Added: `components/PhotoCredit.tsx`, `lib/inquiries.ts`, `docs/BA_WEB_02B_PHOTOGRAPHY_REGISTER.md`,
  seven images in `public/images/dominica/`
- Removed: `components/PlatformExplorer.tsx`, six earlier photographs

This report and its screenshots are committed separately, after the implementation commit.

## 3. Validation

| Check | Result |
|---|---|
| TypeScript (`tsc --noEmit`) | Pass |
| ESLint | Pass |
| Production build (Next.js 16.2.10) | Pass |
| Routes: `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal`, 404 | Pass |
| Layout at 320, 375, 390, 768, 1024, 1440, 1920 px | 49 checks, no overflow, clipped text or broken images |
| Accessibility (axe, WCAG 2.2 A/AA and best practice, 390 and 1440 px) | No violations |
| Console and network errors | None, apart from the expected 404 |
| Links, anchors and assets | 49 of 49 resolve |
| Inquiry calls to action | Correct address and subject on every mail link |
| Platform links | EliteHire Pro, Sentinel and Tropicart return 200 |
| Images | Served through `next/image`; every photograph has alt text and a credit; none repeats across pages |
| Keyboard, mobile menu, active navigation, reduced motion | Pass |
| Secret scan of the staged diff | No matches |

One defect was found and fixed before the implementation commit: the About structure diagram
overflowed at 1024 px.

## 4. Claims governance

- Commercial development and experimental projects are presented as offered, as confirmed by the owner.
- No clients, testimonials, past projects, staff numbers, offices, prices, figures, authorizations or
  invented product screenshots appear.
- The site states that experimental outcomes are not guaranteed and not every proposal is accepted.
- TRITON is described as internal research, not commercially available, with no public trading access
  and no investment, brokerage or advisory service.

## 5. Photography

Seven photographs of Dominica from Wikimedia Commons under CC0, CC BY or CC BY-SA. Full sources,
authors, licenses, checksums and modifications are in
[`BA_WEB_02B_PHOTOGRAPHY_REGISTER.md`](BA_WEB_02B_PHOTOGRAPHY_REGISTER.md).

## 6. Screenshots

In [`ba-web-02b-screenshots/`](ba-web-02b-screenshots/), each as `-desktop.jpg` and `-mobile.jpg`:

`01-homepage-hero`, `02-caribbean-roots`, `03-commercial-technology`, `04-about`, `05-platforms`,
`06-technology-services`, `07-triton-labs`, `08-experimental-engagement`, `09-contact`

Side-by-side comparisons with 02A are in `before-after/` for the five main pages.

## 7. Outstanding limitations and owner decisions

1. **Legal wording.** "No regulated financial services" says financial references "describe platform
   development and company direction only". The site now also offers "Financial operations software"
   to clients. The legal text was not edited; it should be reviewed.
2. **Photo evidence.** The two 2026 CC0 photographs rest on the uploader's own-work declaration.
   Three photographs have no GPS data, so their location rests on the file title. Two date from 2006
   and one other from 2011, so scenes may have changed.
3. **ShareAlike.** Adapted versions of the three CC BY-SA photographs stay under the same license.
   Keep the visible credits.
4. **Email inquiries.** They need the visitor to have an email application. Delivery to
   `contact@blueatlantic.co` was not tested.
5. **Not tested:** Safari, Firefox, physical devices, screen readers and load performance. The
   repository has no automated tests.
6. **Removed from 02A:** the About platform tabs and the Technology focus-area and long-term direction
   sections.
7. **Not served but still in the repository:** earlier generated artwork in `design-assets/generated/`.
8. **Production is unchanged**, so it still shows the old content, and `main` still lists a name-based
   company mailbox in `lib/site.ts`.
