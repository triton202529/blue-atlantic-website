# BA-WEB-03B: About page final refinement

**Classification: `BA_WEB_03B_PARTIALLY_CERTIFIED`**

The About page refinements are implemented and validated. The newly supplied owner
photograph was resolved and inspected, but commercial reuse permission was not
established, so it was not published. The About page uses licensed photographs already
held in the repository. Nothing was merged, pushed, or released to production.

## 1. Starting branch and commit

| Item | Value |
|---|---|
| Repository | `C:\Users\akimw\blueatlantic` |
| Starting branch | `ba-web-03a-final-visual-refinement` |
| Starting HEAD | `04ac450353f3738a251c6d19b43f180717589c30` |
| BA-WEB-03A implementation | `1019907fe1d3327cb87b4c1da1fb30fe9dbcbd9b` |
| BA-WEB-03A classification | `BA_WEB_03A_CERTIFIED_PENDING_OWNER_ACCEPTANCE` |
| Prior BA-WEB-03B state | `BA_WEB_03B_BLOCKED` at `c81dd50455cba5b1d697cce671cadf5d21ba36bd` |
| Working tree | Clean except the untracked nested `blueatlantic/` folder |

The nested folder was left untouched and was not staged.

## 2. Final branch and commit

| Item | Value |
|---|---|
| Branch | `ba-web-03b-about-page-refinement` |
| Implementation commit | `7503480a67990f9a0cab2b5f8a1eeee99e7461b1` |
| Report commit | the commit that updates this file |
| Protected `main` | unchanged |
| Push, merge, production deploy | not done |

## 3. Files changed

- Modified: `app/about/page.tsx`, `app/globals.css`, `app/legal/page.tsx`,
  `docs/BA_WEB_03_PHOTOGRAPHY_REGISTER.md`,
  `docs/BA_WEB_03B_ABOUT_PAGE_REFINEMENT_REPORT.md`
- Added: `docs/ba-web-03b-screenshots/`

The homepage, Platforms, Technology, Contact, navigation, footer, inquiry routes, and
platform classifications were not modified. Photographic files were not deleted.

## 4. Owner-selected photograph resolution

The earlier photographs remain unresolved and unpublished:

| Photograph | Resolved source | Result |
|---|---|---|
| A | Nature Island, `portsmouth_main.jpg`, 1024 × 500 | Reproduction requires permission |
| B | Dominica Weekly, `PORTSMOUTH_AERIAL_VIEW.jpg`, 615 × 353 | All rights reserved; too small for a hero |

The resumed instruction supplied a new preferred photograph.

| Item | Finding |
|---|---|
| Owner link | https://share.google/WwOWPKVzuWdIiakZd |
| Resolved file | https://vamoscaribe.com/api/media/file/Portsmouth.webp |
| Source page | https://vamoscaribe.com/destinations/countries/dominica |
| Size | 1024 × 559 pixels, WebP |
| What it shows | An elevated view of the Cabrits headland at Portsmouth, with shoreline buildings, open ground, and sea on both sides |
| Geography | Portsmouth, Dominica. The source caption reads “Portsmouth, Dominica.” |
| Landscape | Yes |
| Hero suitability | Weak. 1024 pixels is below a full-width desktop hero, and the file would soften if enlarged. |
| Editorial suitability | Possible at a smaller size, but unnecessary if a higher-resolution licensed photograph is available. |

The source page credits several other photographs with a photographer and a Creative
Commons license. This photograph carries only the caption “Portsmouth, Dominica.” No
photographer, source file, or license is named. The site footer states
“Copyright 2026 - VamosCaribe.” No terms page granting commercial reuse was found.
A 404 was returned for `https://vamoscaribe.com/terms`.

Owner selection is not a license to publish. The file was inspected and was not copied
into the website. No purchase was made.

## 5. Photography usage permissions

The new photograph cannot be published on the commercial corporate website with the
rights currently established. The outstanding limitation is permission, and preferably a
higher-resolution original, for that owner-selected photograph.

The two earlier owner-selected photographs also remain unpublished.

## 6. Final photograph placement and justification

Because the owner photograph could not be used, both About placements use the existing
licensed Dominica collection.

| Placement | Photograph | Why |
|---|---|---|
| About hero | Fort Shirley from Prince Rupert Bay, CareAhLine, CC0 1.0 | Highest-resolution bright Portsmouth landscape already approved for About. The crop keeps the fort, shoreline, and bay. CC0 does not require public attribution. |
| Caribbean Heritage | Pointe Baptiste at sunset, Postdlf, CC BY-SA 3.0 | The most attractive licensed editorial photograph in the collection. It remains the heritage photograph because the owner-selected replacement is not cleared for publication. |

Pointe Baptiste is on the north coast of Dominica. It is not labeled as Portsmouth.
Required attribution remains on the Legal information page. No caption is shown beside
the photograph. Descriptive alt text remains.

Indian River panorama and the Fort Shirley telephoto are retained in the repository and
are no longer displayed.

## 7. Hero implementation

The masthead heading above the Fort Shirley rectangle was removed. The About hero is now
a full-width photographic background.

- Eyebrow: ABOUT BLUE ATLANTIC
- Headline: Building with Purpose. Thinking Long Term.
- White headline and a light gold kicker, consistent with the homepage
- Restrained navy gradient behind the text, fading toward the right so the photograph
  remains visible
- Desktop height measured at 576 pixels at 1440 and 648 pixels at 1920, shorter than the
  homepage hero
- Crop adjusted by viewport so the fort roofs and shoreline remain visible
- No buttons, captions, or additional hero text

Glyph contrast at the 10th percentile passed WCAG AA at 390, 768, 1024, 1280, 1440, and
1920 pixels. Headline p10 ranged from 6.63 to 11.31. Kicker p10 ranged from 6.73 to 9.20.

## 8. Removed sections

The standalone “Indian River and Fort Shirley” section was removed, including its
heading, Portsmouth eyebrow, both photographs, and layout containers. Corporate Structure
now leads directly into Caribbean Heritage. The original image files remain in the
repository.

## 9. Typography and alignment corrections

- The Our Vision supporting paragraph is now “Our vision guides the businesses we
  develop, the technologies we create and the opportunities we pursue for the long term.”
  It is centered beneath the vision statement. Measured center offset was 0 pixels at
  desktop, tablet, and mobile.
- The corporate-structure heading is now “Our Corporate Structure.” The hierarchy,
  platform links, and technology navigation are unchanged.
- Caribbean Heritage keeps the cream background, eyebrow, headline, copy, and Contact
  Blue Atlantic button. On desktop the photograph occupies about 43 percent of the
  content width and is vertically centered with the text. On tablet and mobile the
  layout stacks.

Who We Are and How We Build were preserved.

## 10. Responsive validation

The production build was checked at 360, 390, 430, 768, 1024, 1280, 1440, and 1920
pixels.

| Check | Result |
|---|---|
| Horizontal overflow | None |
| Broken images | None |
| Visible photographic captions | None |
| Indian River and Fort Shirley section | Absent |
| About photographs requested | Fort Shirley from the bay, and Pointe Baptiste |
| Corporate structure | Readable on desktop and stacked on mobile |
| Contact Blue Atlantic | `mailto:contact@blueatlantic.co?subject=Corporate inquiry` |
| Platform and technology links | Present and reachable |

## 11. Accessibility

axe WCAG 2 A/AA, 2.1 A/AA, and 2.2 AA checks at 390 and 1440 pixels reported no
violations. Heading order remained intact, with one `h1` on About. Hero text contrast
passed as recorded above. Keyboard focus order on the homepage remained visible.

## 12. Build and lint

| Check | Result |
|---|---|
| `tsc --noEmit` | Passed |
| `eslint` | Passed |
| Production build | Passed in an isolated copy, BUILD_ID `5eHDKiHqXSqsvFzVu_LQz` |
| Layout audit | 56 checks, no problems |
| Console errors or warnings | None |
| Internal and external links checked | 43, all successful |

No automated test script is defined in `package.json`.

## 13. Homepage regression verification

Homepage source was not modified. Before-and-after homepage hero and full-page
screenshots match. The homepage still requests only the Calibishie coast and Indian River
photographs. Platforms, Technology, Contact, and Legal were opened during validation.
Legal changed only by removing the Indian River attribution for a photograph that is no
longer displayed. Pointe Baptiste attribution remains.

## 14. Screenshot locations

- `docs/ba-web-03b-screenshots/before/`
- `docs/ba-web-03b-screenshots/after/`
- `docs/ba-web-03b-screenshots/after/before-after/`

Final About captures are included at desktop, tablet, and mobile sizes, including the
hero, vision, corporate structure, and Caribbean Heritage sections.

## 15. Review server

http://localhost:3200

That port is serving the BA-WEB-03B production build `5eHDKiHqXSqsvFzVu_LQz`.
Ports 3000 and 3100 were left unchanged.

## 16. Remaining limitations

The owner-selected photograph from VamosCaribe is not cleared for commercial publication
and, at 1024 × 559 pixels, is not suitable as a full-width hero. The two earlier
owner-selected photographs also remain unpublished.

If the owner later supplies an original file and permission for Blue Atlantic Inc. to
publish it, that photograph can be reconsidered for the About hero or Caribbean Heritage.

Owner acceptance is still required before merge, push, or production deployment.
