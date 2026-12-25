# BA-WEB-04D image optimization inventory

Original photography and official branding files were retained. Next.js continues to generate responsive derivatives at request time. Display measurements were taken from the isolated production builds at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels.

Talkledger icon SHA-256 remains `550F53DD4C24452BCAF3819D6F535B5DA44FB0C2FE530954A4F9C24A1D4E38C8`.

| Asset | Source | Original size | Max measured display | Baseline delivery | Final delivery | LCP | Change |
|---|---|---:|---|---|---|---|---|
| Calibishie coast | 2560×1347 WebP, 496,640 B | 496,640 B | 1920×800 at 1920 px | Desktop Lighthouse: WebP `w=1920` 214,341 B | Desktop Lighthouse: AVIF `w=1440` 78,130 B; mobile AVIF `w=750` 24,679 B | Yes, home | Added 1440/1536 device sizes; AVIF preferred |
| Fort Shirley from bay | 2400×1800 WebP, 365,888 B | 365,888 B | 1920×648 at 1920 px | Desktop WebP `w=1920` 205,318 B | Desktop AVIF `w=1440` 87,849 B | Yes, about | Same hero delivery changes |
| Hampstead Beach | 2200×1229 WebP, 516,440 B | 516,440 B | 1120×705 at 1920 px | Desktop Lighthouse WebP `w=750` 54,318 B | Desktop AVIF `w=828` 34,118 B | Yes, contact | `sizes` corrected from `55vw` to `59vw` |
| Pointe Baptiste | 2560×1707 WebP, 321,286 B | 321,286 B | 532×414 at 1440 px | Desktop WebP `w=640` 31,961 B | Desktop AVIF `w=640` 18,139 B | No | `sizes` corrected from overstated `100vw` below 62 rem |
| Indian River | 1800×1012 WebP, 570,062 B | 570,062 B | 441×256 at 768 px | Desktop WebP `w=640` 68,386 B | Desktop AVIF `w=640` 32,670 B | No | Desktop `sizes` raised from 27 rem to 28 rem |
| Tropicash logo | 1536×664, 103,087 B | 103,087 B | 622×248 | Shared sizes overstated on small screens and understated at 622 px | Per-logo sizes `(max-width: 62rem) 90vw, 40rem` | No | Quality-preserving size correction |
| Sentinel logo | 512×512 PNG, 100,205 B | 100,205 B | 547×547 | Shared `30rem` underestimated 547 px display | `(max-width: 62rem) 20rem, 35rem` | No | Quality-preserving size correction |
| Talkledger icon | 1024×1024 PNG, 433,922 B | 433,922 B | 432×432 | Desktop requested `w=640` | Desktop requested `w=384` | No | Official file unchanged |
| EliteHire Pro logo | 1536×1536, 125,906 B | 125,906 B | 336×336 | Desktop requested `w=640` | Desktop requested `w=384` | No | Official file unchanged |
| TRITON logo | 580×265 PNG, 111,387 B | 111,387 B | 371×169 | Desktop requested `w=640` | Desktop requested `w=384` | No | Official file unchanged |
| Tropicart emblem | 512×512 WebP, 27,926 B | 27,926 B | 143×143 | `sizes="8rem"` | `sizes="9.5rem"` | No | Displayed emblem was slightly larger than 8 rem |
| Header seal | display PNG | 124,401 B | 48×48 | `w=48` / `w=96` | unchanged selection, now AVIF | No | Existing eager header logo retained |

Hero images remain `preload` with `fetchPriority="high"`. Below-the-fold photographs and platform logos remain lazy-loaded by the default Next.js image behavior. Original source files and Legal-page attribution were not removed.

AVIF is served when the browser accepts it. WebP remains the fallback. Quality remains the Next.js default of 75. Visual comparison against BA-WEB-04C screenshots showed the same crops, overlays, typography and composition.
