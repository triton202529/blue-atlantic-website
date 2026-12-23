# BA-WEB-03: Premium Portsmouth photography and final corporate refinement

**Classification: `BA_WEB_03_CERTIFIED_PENDING_OWNER_ACCEPTANCE`**

Owner acceptance has not been given. Nothing was merged, pushed, or released to production.

Certification applies only to the work completed and verified in this phase. The preferred
freely licensed aerial panorama of Portsmouth and Prince Rupert Bay was not available.
The homepage and Caribbean Heritage placements use the two strongest authorized photographs
that were available, and both are labeled with their actual locations.

## 1. Repository

| Item | Value |
|---|---|
| Repository | `triton202529/blue-atlantic-website` |
| Starting branch | `ba-web-02b-corporate-refinement` |
| Starting commit | `e2d1525c9d042f79f6805d5830d33cabe7671df8` |
| Development branch | `ba-web-03-portsmouth-photography` |
| Implementation commit | `1743e4b4a6723b3c9cb147273cac98aacae8d9ab` |
| Final branch | `ba-web-03-portsmouth-photography` |
| Protected `main` | unchanged |
| Push, merge, production deploy | not done |

This report is committed separately, after the implementation commit. The final commit is
the report commit on this branch.

### Working tree

At the start of the phase the working tree was clean except for the untracked nested
`blueatlantic/` folder, which was left untouched and was not staged.

After the implementation commit, the only untracked path is still that nested folder.
The report commit adds this file only.

### Local preview identity

- Review URL: http://localhost:3200
- Source: clean copy of the implementation, `npm ci`, `npm run build`, `next start`
- Build ID: `B2UAtpTiVFcSU6jkV-KrS`, confirmed in the served homepage
- Port 3000 still serves an older build and should not be used for this review
- Port 3100 still serves the BA-WEB-02A preview

## 2. Files changed

Implementation commit `1743e4b`:

- Modified: `app/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/globals.css`,
  `components/SiteFigure.tsx`, `lib/images.ts`
- Added: five optimized photographs, nine original photographs, the photography register,
  contact sheets, and screenshots
- Removed from the public site: `fort-shirley-battery.webp`, `cabrits-headland.webp`,
  `portsmouth-boats.webp`

Platforms, Technology, legal text, inquiry addresses, and platform availability were not changed.

## 3. Owner-supplied photographs

Searched Downloads, Documents, OneDrive, and the repository `design-assets/` folder.
Website screenshots were not treated as photographic assets.

| File | Finding | Used |
|---|---|---|
| `OneDrive/Pictures/site image1.png` through `site image4.png` | Generated office scenes, not photographs of Portsmouth | No |
| Personal document photographs found during the search | Not landscape photography | No |

No original owner-supplied photograph of Portsmouth or northern Dominica was located.
Those files remain unavailable for this phase. The owner may still supply them for a later review.

The generated office scenes were not reproduced in the contact sheet, because they depict
invented offices and figures.

## 4. Newly sourced photographs

New Commons photographs used:

- Calibishie coast, Hans Hillewaert, CC BY-SA 3.0
- Pointe Baptiste at sunset, Postdlf, CC BY-SA 3.0
- Indian River panorama, Hans Hillewaert, CC BY-SA 3.0
- Fort Shirley buildings, CareAhLine, CC0 1.0
- Hampstead Beach, Hans Hillewaert, CC BY-SA 3.0

Already licensed photographs retained:

- Fort Shirley from Prince Rupert Bay, moved from the homepage hero to the About introduction
- Prince Rupert Bay, Indian River, and Syndicate Falls, kept on the homepage

Full provenance is in [`BA_WEB_03_PHOTOGRAPHY_REGISTER.md`](BA_WEB_03_PHOTOGRAPHY_REGISTER.md).

## 5. Selection methodology

Photographs were judged for beauty, light, composition, resolution, and whether they still
worked after the website crop. A photograph was not selected merely because it showed Portsmouth.

The two priority placements were chosen from layout comparisons, not from the files alone.
The homepage received the stronger daylight coastal photograph. Caribbean Heritage received
the stronger sunset photograph. The two images are distinct.

North-coast photographs are labeled as Calibishie, Pointe Baptiste, or Hampstead. They are
not labeled as Portsmouth.

## 6. Homepage hero

**Selected:** Calibishie coast.

Why:

- Clearest turquoise water, coastline, and sea stack in the authorized collection
- Holds the headline without hiding the photograph
- Remains intact on a 390 px mobile crop
- Stronger in the homepage layout than the previous Fort Shirley hero

The headline, supporting copy, and both calls to action are unchanged.
The dark full-frame overlay was replaced with a lighter directional gradient.

Candidates considered for the hero:

1. Calibishie coast — selected
2. Pointe Baptiste sunset — stronger as the heritage photograph
3. Batalie Bay — attractive, but west coast, not Portsmouth or northern Dominica
4. Fort Shirley from the bay — previous hero; moved to the About introduction
5. Cabrits headland in sun — rejected because of a large sun flare

## 7. Caribbean Heritage

**Selected:** Pointe Baptiste at sunset.

Why:

- Second strongest photograph in the authorized collection
- Distinct from the daylight homepage hero
- The 4:3 crop keeps the cliff, surf, and distant coast
- No dark overlay

The headline "Rooted here, looking outward", the supporting text, and the Contact Blue Atlantic
call to action are unchanged.

Candidates considered:

1. Pointe Baptiste — selected
2. Calibishie — reserved for the homepage
3. Indian River, 2023 — kept on the homepage
4. Fort Shirley from the bay — used as the About introduction
5. Batalie Bay — outside the requested geography

## 8. Other placements

| Placement | Photograph | Why |
|---|---|---|
| About introduction | Fort Shirley from Prince Rupert Bay | Strongest remaining Portsmouth panorama; replaces the cannon photograph |
| About complementary | Indian River panorama and Fort Shirley buildings | Portsmouth river and historic buildings, without repeating homepage photographs |
| Contact | Hampstead Beach | Brighter and more attractive than the previous fishing-boat photograph |

A third complementary About photograph was not added. The remaining candidates were either
already used, geographically outside the brief, or weakened by flare, scaffolding, or dull light.

## 9. Before and after

| Comparison | Before | After |
|---|---|---|
| Homepage hero | Fort Shirley in vegetation, heavy dark overlay | Calibishie coast, lighter gradient |
| Caribbean Heritage | Cabrits coastline, washed sky | Pointe Baptiste sunset |
| About introduction | Fort Shirley cannons in the foreground | Fort Shirley, Cabrits, and Prince Rupert Bay |
| Contact | Fishing boats and an overcast waterfront | Hampstead Beach |

See [`ba-web-03-screenshots/before-after/`](ba-web-03-screenshots/before-after/).

## 10. Geographic verification

| Photograph | Label used on the site | Evidence |
|---|---|---|
| Calibishie | Calibishie, north coast of Dominica | GPS 15.59300833, -61.35653889 and file description |
| Pointe Baptiste | Pointe Baptiste, north coast of Dominica | File description: north coast, Saint Andrew Parish |
| Fort Shirley from the bay | Fort Shirley and the Cabrits, Portsmouth | GPS 15.579386, -61.473594 |
| Indian River panorama | Indian River, Portsmouth | File description: near Portsmouth |
| Fort Shirley buildings | Fort Shirley, Portsmouth | GPS 15.579314, -61.473667 |
| Hampstead Beach | Hampstead Beach, north coast of Dominica | GPS 15.59635278, -61.37035 |
| Prince Rupert Bay | Prince Rupert Bay, Portsmouth | File description |
| Indian River, 2023 | Indian River, Portsmouth | GPS 15.572358, -61.453931 |
| Syndicate Falls | Syndicate Falls, northern Dominica | GPS 15.517314, -61.429386 |

No photograph from another island is presented as Dominica. No AI landscape is presented
as a photograph of Portsmouth.

## 11. Licensing and attribution

Every photograph in use has a Commons license that permits commercial reuse.
Visible credits remain on the page. ShareAlike adaptations stay under the same license.
No photograph was purchased.

Unavailable or rejected candidates are listed in the photography register.

## 12. Image optimization

Originals are stored in `design-assets/photography-originals/` and are not served.
Served files are WebP. `next/image` provides responsive sizes. The homepage hero is preloaded.
Other photographs use the default lazy loading. Each photograph has descriptive alternative text
and a focal point where the crop needs it.

Served masters range from 173 KB to 594 KB. The homepage hero master is 2560 px wide.

## 13. Responsive validation

Checked at 1920, 1440, 1280, 1024, 768, 430, 390, and 360 px. 56 layout checks, covering
seven routes at each width: no horizontal overflow, clipped text, or broken images.

Homepage hero text remains readable on desktop. On mobile the photograph is a separate band
above the headline, and the sea stack and coastline remain visible. The heritage photograph
keeps the cliff and sea on mobile. Contact keeps the beach and headland.

## 14. Accessibility

axe, WCAG 2.2 A/AA and best practice, at 390 and 1440 px: no violations.
Keyboard order, mobile menu, and reduced motion behaved as before.

## 15. Build and tests

| Check | Result |
|---|---|
| TypeScript | Pass |
| ESLint | Pass |
| Production build, Next.js 16.2.10 | Pass |
| Automated unit tests | None are defined in this repository |
| Browser console | No errors, apart from the expected missing-page check |

## 16. Link validation

49 of 49 checked links, anchors, and assets resolved.

- Navigation, footer, and legal links resolved
- Contact, technology, research, and corporate mail links still use `contact@blueatlantic.co`
- EliteHire Pro, Sentinel, and Tropicart returned 200
- Photograph source and license links returned 200

No email was sent.

## 17. Screenshot package

[`docs/ba-web-03-screenshots/`](ba-web-03-screenshots/):

Desktop: homepage hero, complete homepage, About introduction, Caribbean Heritage, complete
About page, Contact hero, complete Contact page, Platforms, Technology, Triton Labs.

Mobile: homepage hero, complete homepage, About page, Caribbean Heritage, Contact, Platforms,
Technology.

Before and after: homepage hero, Caribbean Heritage, About introduction, Contact photograph.

## 18. Photography contact sheet

[`docs/ba-web-03-photography/`](ba-web-03-photography/):

- `02-selected.jpg` — photographs in use, with location, resolution, and license
- `03-priority-hero.jpg` — homepage candidates
- `04-priority-heritage.jpg` — Caribbean Heritage candidates
- `05-not-selected.jpg` — rejected or unavailable candidates

## 19. Remaining limitations

- No owner-supplied Portsmouth photograph was available.
- No freely licensed high-resolution aerial of Portsmouth and Prince Rupert Bay was found.
  The homepage therefore uses the strongest authorized coastal photograph, which is Calibishie,
  not an aerial of Portsmouth.
- Pointe Baptiste, Calibishie, and Hampstead are northern Dominica, not Portsmouth. Portsmouth
  remains on the About introduction, the About complementary photographs, and the homepage
  Caribbean Roots section.
- The Fort Shirley buildings photograph shows a small amount of scaffolding.
- CC0 declarations were not independently confirmed beyond the Commons file pages.

## 20. Production readiness

The local preview is ready for owner review at http://localhost:3200.

The branch has not been pushed. Production deployment should wait for owner acceptance.
If the owner supplies a stronger authorized Portsmouth photograph, the homepage and heritage
placements should be reviewed again before any release.
