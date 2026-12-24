# BA-WEB-03A: Final visual refinement and photography cleanup

**Classification: `BA_WEB_03A_CERTIFIED_PENDING_OWNER_ACCEPTANCE`**

Owner acceptance has not been given. Nothing was merged, pushed, or released to production.

## 1. Starting repository state

| Item | Value |
|---|---|
| Repository | `C:\Users\akimw\blueatlantic` |
| Remote | `triton202529/blue-atlantic-website` |
| Starting branch | `ba-web-03-portsmouth-photography` |
| Starting HEAD | `79c7138325d32362e4c7f379898f2fe3e5bd04fc` |
| Previous implementation | `1743e4b4a6723b3c9cb147273cac98aacae8d9ab` |
| Previous classification | `BA_WEB_03_CERTIFIED_PENDING_OWNER_ACCEPTANCE` |
| Working tree | Clean except the untracked nested `blueatlantic/` folder |

The nested folder was left untouched and was not staged. Port 3200 was serving the BA-WEB-03
build `B2UAtpTiVFcSU6jkV-KrS`. Ports 3000 and 3100 were left running.

## 2. Starting branch and commit

Branch `ba-web-03-portsmouth-photography` at `79c7138325d32362e4c7f379898f2fe3e5bd04fc`.
Baseline screenshots were taken from that build before any code change.

## 3. Final branch and commit

| Item | Value |
|---|---|
| Development branch | `ba-web-03a-final-visual-refinement` |
| Implementation commit | `1019907fe1d3327cb87b4c1da1fb30fe9dbcbd9b` |
| Protected `main` | unchanged |
| Push, merge, production deploy | not done |

This report is committed separately, after the implementation commit. The report commit is
the branch tip.

## 4. Files modified

Implementation:

- Modified: `app/page.tsx`, `app/contact/page.tsx`, `app/legal/page.tsx`, `app/globals.css`,
  `components/SiteFigure.tsx`, `lib/images.ts`, `docs/BA_WEB_03_PHOTOGRAPHY_REGISTER.md`
- Removed: `components/PhotoCredit.tsx`
- Added: `docs/ba-web-03a-screenshots/`

Platform descriptions, availability, inquiry addresses, and corporate structure were not changed.
Photographic files were not deleted. Prince Rupert Bay and Syndicate Falls remain in the
repository and are no longer requested by a public page.

## 5. Homepage hero changes

The Calibishie photograph, headline, supporting paragraph, both calls to action, and
full-width presentation are unchanged.

The desktop overlay keeps a dark left side behind the headline and supporting text, then
falls away sooner toward the right so the ocean, coastline, and vegetation read more clearly.
The lower scrim that had supported the caption was removed with the caption. No saturation
or recoloring was applied.

The hero kicker on the photograph was lightened from `#d3b373` to `#f4e4be` so the small
gold label meets contrast on the photograph. The headline remains white.

The visible caption at the bottom of the hero was removed. No replacement credit, watermark,
or floating control was added. Descriptive alt text remains.

Glyph contrast on the rendered hero text, at 1024, 1280, 1440, and 1920 px, met WCAG AA at
the 10th percentile: headline at least 3:1, supporting text, kicker, and the line button at
least 4.5:1.

## 6. Intermediate photography section removal

The standalone homepage block with Prince Rupert Bay, Syndicate Falls, and their captions
was removed, including its layout, spacing, and image requests. Proprietary Platforms now
leads directly into Caribbean Roots. No replacement gallery was added.

## 7. Caribbean Roots sizing adjustments

The Indian River photograph remains. On desktop the section is a balanced two-column
layout. At 1280 px the photograph is 562 by 350 px. At 1440 px it is 615 by 374 px. Both
are within the requested 350–400 px height, with a landscape crop that keeps the river,
trees, and palms. Below 1280 px the photograph keeps a 16:9 ratio and stacks under the text
on smaller screens. The warm neutral background and the approved copy are unchanged. The
visible caption under the photograph was removed.

## 8. Sitewide photographic caption removal

Visible captions were removed from Home, About, and Contact. Platforms and Technology do
not use landscape photography. No public page other than Legal information shows a
photograph location credit, photographer credit, license credit, or resizing notice beside
an image. Alt text was kept.

## 9. Photography licensing and attribution compliance

Checked on 23 December 2026 against the Creative Commons legal codes and Commons metadata.

| Photograph | License | Attribution required | Treatment |
|---|---|---|---|
| Calibishie coast | CC BY-SA 3.0 | Yes | Centralized on Legal information |
| Indian River, homepage | CC BY 4.0 | Yes | Centralized on Legal information |
| Indian River panorama, About | CC BY-SA 3.0 | Yes | Centralized on Legal information |
| Pointe Baptiste | CC BY-SA 3.0 | Yes | Centralized on Legal information |
| Hampstead Beach | CC BY-SA 3.0 | Yes | Centralized on Legal information |
| Fort Shirley from the bay | CC0 1.0 | No | No public credit required |
| Fort Shirley buildings | CC0 1.0 | No | No public credit required |
| Prince Rupert Bay | CC BY-SA 3.0 | Yes if displayed | No longer displayed |
| Syndicate Falls | CC0 1.0 | No | No longer displayed |

CC BY 4.0 section 3(a)(2) allows attribution by a link to a page that contains the required
information. CC BY-SA 3.0 allows the credit in any reasonable manner. No author requested a
different method. Legal information is linked from the footer of every page and records
title, creator, source link, license link, and the resizing and cropping notice. CC BY-SA
adaptations remain available under CC BY-SA 3.0.

The internal register remains at `docs/BA_WEB_03_PHOTOGRAPHY_REGISTER.md`. Calibishie and
Pointe Baptiste remain identified as north-coast locations, not Portsmouth.

## 10. Photography Credits page

No Photography Credits page, navigation item, footer link, popup, or floating credit control
was created. The only public attribution is a subsection of the existing Legal information page.

## 11. Platform and technology content

The homepage still presents Technology Built for Your Business and the eight client service
categories. The six platforms remain in the same order, with the same logos, status labels,
and links. TRITON remains an internal research system. Client technology services remain
visible, and the existing inquiry routes are unchanged.

## 12. Triton Labs positioning

Triton Labs keeps its dark presentation and the heading Research. Experimentation. Innovation.
It remains the research and development division of Blue Atlantic Technologies. The homepage
still shows the first eight research areas and both research calls to action. No new research
claims were added.

## 13. Responsive validation

Checked at 1920, 1440, 1280, 1024, 768, 430, 390, and 360 px across Home, About, Platforms,
Technology, Contact, Legal, and the missing-page route. 56 layout checks found no horizontal
overflow, broken images, clipped text, or undersized controls. Mobile navigation opened,
closed with Escape, and reached About.

## 14. Accessibility

axe, WCAG 2.2 A/AA and best practice, at 390 and 1440 px: no violations. Keyboard order
starts at Skip to content. Focus indicators remain visible. Headings stay in order. Images
keep descriptive alternative text. Hero text contrast is recorded in section 5.

## 15. Technical validation

| Check | Result |
|---|---|
| TypeScript | Pass |
| ESLint | Pass |
| Production build, Next.js 16.2.10 | Pass |
| Automated unit tests | None are defined in this repository |
| Browser console | No errors or warnings on the checked routes |
| Internal and external links | 44 of 44 resolved |
| Unused homepage photographs | Prince Rupert Bay and Syndicate Falls are no longer requested |

The production build was made in a separate copy so the project `.next` directory used by
port 3000 was not rebuilt. No dependency was added.

## 16. Screenshot evidence

[`docs/ba-web-03a-screenshots/before/`](ba-web-03a-screenshots/before/) holds the BA-WEB-03 baseline.

[`docs/ba-web-03a-screenshots/after/`](ba-web-03a-screenshots/after/) holds the desktop and
mobile package, including the homepage sections, full public pages, and mobile navigation.

Before-and-after comparisons:

- `after/before-after/hero-overlay.jpg`
- `after/before-after/roots-and-photo-section.jpg`
- `after/before-after/contact-caption.jpg`
- `after/before-after/about-captions.jpg`
- `after/before-after/hero-mobile.jpg`

## 17. Owner review URL

http://localhost:3200

The server is the BA-WEB-03A production build `F_DQO5IyTDVdmHUp75Ds3`, confirmed in the
served homepage. The temporary validation server on port 3202 was stopped. Port 3000 still
serves an older build and is not the review site. Port 3100 was left unchanged.

## 18. Outstanding limitations

- CC0 status for the Fort Shirley photographs remains the uploader's declaration, as
  previously recorded. Those files are not currently required to carry public attribution.
- Prince Rupert Bay and Syndicate Falls remain stored as approved assets and are not shown.
- No owner-supplied Portsmouth photograph was introduced in this phase.
- This certification does not include owner acceptance, merge, push, or deployment.

## 19. Production deployment

No production deployment, Vercel promotion, domain change, or DNS change occurred.
