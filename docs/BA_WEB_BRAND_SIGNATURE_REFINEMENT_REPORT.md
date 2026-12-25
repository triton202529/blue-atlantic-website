# Blue Atlantic brand signature, Caribbean imagery and visual refinement

**Classification: `BA_WEB_BRAND_REFINEMENT_COMPLETE_PENDING_OWNER_ACCEPTANCE`**

The approved slogans, the reduced Indian River photograph, and the selective
photographic treatment are implemented on the local preview. Production remains
unchanged. Owner visual acceptance is still required. Nothing was merged into
main or deployed.

## 1. Starting branch and commit

| Item | Value |
|---|---|
| Repository | `blue-atlantic-website` |
| Starting branch | `ba-web-03f-contact-engagement-polish` |
| Starting commit | `78575e1366ae857750d11fb141d3f150704c6752` |
| Working tree at start | Clean except the untracked nested `blueatlantic/` folder |

The nested folder was left untouched and was not staged. Port 3200 was serving
the BA-WEB-03F review build. Ports 3000 and 3100 were left running.

## 2. Final development branch and commit

| Item | Value |
|---|---|
| Branch | `ba-web-brand-signature-refinement` |
| Implementation commit | `3351f84f27b16f272da3273fd24e9fca24b2cce4` |
| Report commit | the commit that adds this file |
| Merge, production deploy | not done |

## 3. Modified files

- `app/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`
- `app/legal/page.tsx`
- `app/globals.css`
- `components/SiteFigure.tsx`
- `lib/site.ts`
- `docs/BA_WEB_03_PHOTOGRAPHY_REGISTER.md`
- `docs/ba-web-brand-screenshots/`
- `docs/BA_WEB_BRAND_SIGNATURE_REFINEMENT_REPORT.md`

Original photograph files were not modified. Platforms, Technology, header,
navigation, and footer structure were not redesigned.

## 4. Approved slogan placements

The slogans are stored in `lib/site.ts` with the approved wording and
punctuation.

| Slogan | Placement |
|---|---|
| Your future looks bright with Blue Atlantic. | Homepage closing section, as the section heading |
| Your future looks bright with Blue Atlantic. | Contact hero, as a short line beneath the existing introduction |
| Caribbean roots. Global ambitions. A brighter future. | About page, Caribbean heritage section |

The Contact heading remains `Start the Conversation.` The slogans are not
repeated through the rest of the site.

The homepage closing section also includes the approved supporting text and a
`Connect with Blue Atlantic` link to `/contact`.

## 5. Indian River image size comparison

The Indian River photograph is displayed on the homepage Caribbean Roots
section. It is not currently displayed on the About page. The About Caribbean
heritage section retains the Pointe Baptiste photograph and the existing
narrative.

Displayed photograph area, measured from the image frame:

| Width | Before | After | After as share of before |
|---|---|---|---|
| 1440 | 615 × 374, 230,180 px² | 417 × 242, 100,939 px² | 43.9% |
| 768 | 699 × 393, 274,758 px² | 441 × 256, 113,065 px² | 41.2% |
| 390 | 350 × 197, 68,906 px² | 230 × 130, 29,859 px² | 43.3% |

The reduced photograph keeps a 16:9 frame, natural proportions, and the existing
alt text. The surrounding text remains visually dominant.

## 6. Photographic treatment

`SiteFigure` accepts an optional `treatment` of `left` or `right`. The treatment
is CSS-only:

- rotation of 1.5 degrees, reversed between neighboring editorial photographs
- a soft Atlantic-blue glow behind the frame
- edge softening through a mask and a restrained vignette
- rotation removed at 40rem and below

Adjustable custom properties:

- `--photo-rotate`
- `--photo-glow-color`
- `--photo-glow-spread`
- `--photo-edge`

Applied to:

- homepage Indian River photograph
- About Pointe Baptiste heritage photograph
- homepage closing Prince Rupert Bay photograph

Not applied to heroes, logos, platform marks, icons, or navigation.

The closing photograph uses the retained Prince Rupert Bay image. Its Creative
Commons attribution was added to the Legal information page.

## 7. Responsive validation

The layout audit covered 360, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels.

| Check | Result |
|---|---|
| Layout checks | 56 |
| Layout problems | 0 |
| Horizontal overflow | None reported |
| Console errors or warnings | 0 |
| axe violations at 390 and 1440 | 0 |
| Broken images | None |
| Heading hierarchy | Homepage and About keep one h1; new section titles are h2 |

Measured contrast:

| Element | Ratio |
|---|---|
| Homepage closing heading | 14.61:1 |
| Homepage closing supporting text | 8.12:1 |
| About brand signature | 8.29:1 |
| Contact slogan | 9.39:1 |

Desktop, tablet, and mobile views of the revised sections were inspected. At
1024 and 1920 pixels the Indian River photograph, closing section, and About
signature remained aligned and unclipped. Rotation is removed on narrow mobile
screens.

## 8. Build and regression results

| Check | Result |
|---|---|
| `tsc --noEmit` | Passed |
| `eslint` | Passed |
| Isolated production build | Passed, BUILD_ID `UrHVRzBwhYHEYrAmz3XvK` |
| Static generation | 13 pages in 816 ms |
| Links checked | 52, all successful |
| Email and WhatsApp links | Present and unchanged |
| Inquiry buttons | Existing destinations preserved |
| Homepage `Connect with Blue Atlantic` | Navigates to `/contact` |

No automated unit-test script is defined in `package.json`. No tests were
weakened or added.

Platforms, Technology, contact pathways, and legal notices remain in place. The
homepage closing section, reduced Indian River photograph, About signature, and
Contact slogan are the intended content changes.

## 9. Performance findings

- No new dependency or animation framework was added.
- The treatment uses CSS rotation, gradients, mask, and shadow.
- Original image files are unchanged.
- The smaller Indian River display requested a 432-pixel optimized image at
  1440 pixels, shown at 417 pixels.
- The closing photograph requested a 288-pixel optimized image, shown at 263
  pixels.
- Hero images remain full compositions and were not given the editorial
  treatment.

The project `.next` directory was not rebuilt. Its BUILD_ID remains
`t3P1VI-0wmZsZf9MkvcDu`.

## 10. Before-and-after screenshots

- `docs/ba-web-brand-screenshots/before/`
- `docs/ba-web-brand-screenshots/after/`

The sets include the homepage closing area, Caribbean Roots, Indian River,
Contact, full homepage, full About page, and desktop, tablet, and mobile views.
The after set also includes a close-up of the photographic treatment.

## 11. Local preview URL

http://localhost:3200

That port is serving the brand-refinement production build
`UrHVRzBwhYHEYrAmz3XvK` from an isolated copy of
`ba-web-brand-signature-refinement`. The homepage contains
`Your future looks bright with Blue Atlantic.` The About page contains
`Caribbean roots. Global ambitions. A brighter future.`

Review pages:

- http://localhost:3200/
- http://localhost:3200/about
- http://localhost:3200/contact

Ports 3000 and 3100 were left unchanged.

## 12. Remaining limitations

- The Indian River photograph lives on the homepage Caribbean Roots section,
  not on the About page. The About page keeps the Pointe Baptiste heritage
  photograph.
- The photographic glow is intentionally restrained. Owner review should confirm
  that the angle, glow, and edge softening match the requested look.
- No automated unit-test suite exists in this repository.
- Production and the live website were not changed.

## 13. Production confirmation

Production remains unchanged. Nothing was merged into main, deployed, or used
to replace the live website. Unrelated projects were not modified.

Owner visual acceptance is required before any merge or production release.
