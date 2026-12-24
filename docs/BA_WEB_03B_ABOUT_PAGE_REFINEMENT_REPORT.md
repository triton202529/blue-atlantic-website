# BA-WEB-03B: About page final refinement

**Classification: `BA_WEB_03B_BLOCKED`**

The owner-selected photographs were resolved and inspected. Commercial reuse permission
could not be established for either photograph, so neither image was published. The About
page was not changed. Nothing was merged, pushed, or released to production.

## 1. Starting branch and commit

| Item | Value |
|---|---|
| Repository | `C:\Users\akimw\blueatlantic` |
| Starting branch | `ba-web-03a-final-visual-refinement` |
| Starting HEAD | `04ac450353f3738a251c6d19b43f180717589c30` |
| BA-WEB-03A implementation | `1019907fe1d3327cb87b4c1da1fb30fe9dbcbd9b` |
| BA-WEB-03A classification | `BA_WEB_03A_CERTIFIED_PENDING_OWNER_ACCEPTANCE` |
| Working tree | Clean except the untracked nested `blueatlantic/` folder |

The nested folder was left untouched and was not staged.

## 2. Final branch and commit

| Item | Value |
|---|---|
| Branch | `ba-web-03b-about-page-refinement` |
| Implementation commit | none; the About page was not modified |
| Report commit | the commit that adds this file |
| Protected `main` | unchanged |

## 3. Files changed

Only this report was added. No page, component, stylesheet, image, or legal notice was changed.
The approved homepage refinements remain as committed in BA-WEB-03A.

## 4. Owner-selected photograph resolution

Both share links resolved to publicly hosted JPEG files. The files were downloaded to a
temporary inspection folder and were not copied into the website.

### Photograph A

| Item | Finding |
|---|---|
| Owner link | https://share.google/z0ZuOR5aJjK4JycGM |
| Preferred placement | Caribbean Heritage |
| Resolved file | https://www.nature-island.com/images/posts/portsmouth_main.jpg |
| Source page | https://www.nature-island.com/places-to-go/portsmouth/ |
| Size | 1024 × 500 pixels, 335,313 bytes, JPEG |
| What it shows | An elevated view of Portsmouth and Prince Rupert Bay, with the Cabrits headland in the distance |
| Geography | Portsmouth, Dominica. The image is not labeled as another town. |

The photograph is a landscape aerial with clear water, town, and hills. At 1024 pixels wide
it is weaker than a full-width desktop hero needs, especially at 1440 and 1920 pixels. It
could serve a smaller editorial placement only if a reuse right were established. The
Portsmouth page does not name a photographer.

### Photograph B

| Item | Finding |
|---|---|
| Owner link | https://share.google/NTK9oHKE6ukGudkUA |
| Preferred placement | About page hero |
| Resolved file | http://www.dominica-weekly.com/wp-content/uploads/2016/08/PORTSMOUTH_AERIAL_VIEW.jpg |
| Source page | https://www.dominica-weekly.com/aerial-view-of-dominicas-indian-river-and-portsmouth/ |
| Size | 615 × 353 pixels, 102,780 bytes, JPEG |
| What it shows | An aerial view of Portsmouth, Prince Rupert Bay, and the Indian River mouth, with forested mountains behind the town |
| Geography | Portsmouth and the Indian River, Dominica |

The article is titled “Aerial View of Dominica’s Indian River And Portsmouth,” dated
19 February 2018, and credited to “Guest.” No photographer is named. At 615 × 353 pixels
the file is too small for a full-width background hero and would soften visibly if enlarged.

## 5. Photography usage permissions

Neither source grants the reuse this website would require.

Photograph A is published by Nature Island. Its terms, updated 6 May 2026, state that
imagery on the site is owned by or licensed to the operator. Visitors may browse and share
links for personal, non-commercial purposes, and may not reproduce substantial portions of
the site without permission. A commercial corporate About page is outside that permission.

Photograph B is published by Dominica Weekly / Purely Dominica. The site carries an
“All Rights Reserved” copyright notice. The article does not grant a Creative Commons
license or any other reuse right, and it does not identify the photographer.

Owner selection of a photograph is not itself a license to publish it. No purchase was
made. No substitute photograph was introduced.

## 6. Final photograph placement

No new placement was made.

If permitted originals are supplied later:

- Photograph A is the stronger hero candidate, provided a higher-resolution original is available.
- Photograph B shows Portsmouth and the Indian River and could suit Caribbean Heritage, but the available file is too small for the hero.

Those placements remain subject to permission and to inspection of the original files.

## 7. Hero, removed sections, and typography

Not implemented. The About page still uses the BA-WEB-03A composition:

- Masthead heading above the Fort Shirley panorama
- Who We Are, Our Vision, How We Build, and the current corporate-structure heading
- The Indian River and Fort Shirley photography section
- Caribbean Heritage with the Pointe Baptiste photograph

The requested typography-led hero fallback was not applied. The permission instruction for
this phase is to report the blocker and request the original files or permission before
changing the page.

## 8. Validation

Implementation validation was not run, because no About page change was made.

| Check | Result |
|---|---|
| Type checking, lint, production build | Not rerun; no source change |
| Responsive, accessibility, link, and console checks | Not rerun; no source change |
| Homepage regression | Homepage source was not modified |
| Visible captions | Unchanged from BA-WEB-03A; captions remain absent outside Legal information |

## 9. Screenshot locations

No BA-WEB-03B screenshot package was created. The current About page remains the
BA-WEB-03A page already recorded in `docs/ba-web-03a-screenshots/`.

## 10. Review server

http://localhost:3200

That port is still serving the BA-WEB-03A production build `F_DQO5IyTDVdmHUp75Ds3`.
No BA-WEB-03B build was produced. Ports 3000 and 3100 were left unchanged.

## 11. Blocker and requested owner action

BA-WEB-03B cannot be completed or certified until the owner provides, for each selected photograph:

1. The original file, preferably at a resolution suitable for the intended placement.
2. Permission for Blue Atlantic Inc. to publish that photograph on the commercial corporate website, or confirmation that Blue Atlantic owns the photograph.

A higher-resolution original of Photograph A is especially important if it is to be used as the About hero. Photograph B, at the resolution currently available, should not be used as a full-width hero.

After those files and permissions are received, the About page refinement can proceed on this branch.
