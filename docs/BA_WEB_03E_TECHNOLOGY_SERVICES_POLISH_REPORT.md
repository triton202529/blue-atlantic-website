# BA-WEB-03E: Technology services and research portfolio polish

**Classification: `BA_WEB_03E_CERTIFIED_PENDING_OWNER_ACCEPTANCE`**

The Technology page refinements are implemented and validated. Nothing was merged,
pushed, or released to production. Owner acceptance is still required.

## 1. Executive summary

The Technology page now presents two complementary capabilities more clearly:
commercial software engineering through Blue Atlantic Technologies, and research
and experimental development through Triton Labs.

The approved hero is preserved. The commercial capability list is expanded from
eight items to twelve. A Solutions Across Industries section and a closing client
invitation are added. The project process is restated as five stages. The Triton
Labs section is preserved. The TRITON example is replaced with a compact showcase
that reuses the approved Platforms logo and keeps the required disclosure.

Home, About, Platforms, and Contact remain visually aligned with the BA-WEB-03D
baseline.

## 2. Starting branch and commit

| Item | Value |
|---|---|
| Repository | `blue-atlantic-website` |
| Local workspace | `C:\Users\akimw\blueatlantic` |
| Remote | `https://github.com/triton202529/blue-atlantic-website.git` |
| Starting branch | `ba-web-03d-platform-portfolio-polish` |
| Starting HEAD | `230224dea800958690f819e9b2e7c65ab957b795` |
| BA-WEB-03D implementation | `450e9936672a1b455656d0a7243659bef76423b6` |
| BA-WEB-03D report | `230224dea800958690f819e9b2e7c65ab957b795` |
| Previous classification | `BA_WEB_03D_CERTIFIED_PENDING_OWNER_ACCEPTANCE` |
| Working tree | Clean except the untracked nested `blueatlantic/` folder |

The nested folder was left untouched and was not staged. Port 3200 was serving the
BA-WEB-03D review build. Ports 3000 and 3100 were left running.

Baseline screenshots of Home, About, Platforms, Contact, Legal, and Technology
were captured from `http://localhost:3200` before implementation.

Home, About, Platforms, and Contact matched the BA-WEB-03D after screenshots at
0.000% differing pixels. The Technology full-page capture differed by 0.039%
against the BA-WEB-03D Technology screenshot. The page height was identical, the
live copy matched the 03D Technology page, and visual inspection showed the same
structure. That difference is recorded as JPEG capture variation, not a content
change.

## 3. Final branch and commits

| Item | Value |
|---|---|
| Branch | `ba-web-03e-technology-services-polish` |
| Implementation commit | `4918d783f70476d691b54503cf78c77a26bc9077` |
| Report commit | the commit that adds this file |
| Push, merge, production deploy | not done |

## 4. Files modified

- `app/technology/page.tsx`
- `app/globals.css`
- `lib/divisions.ts`
- `docs/ba-web-03e-screenshots/`
- `docs/BA_WEB_03E_TECHNOLOGY_SERVICES_POLISH_REPORT.md`

`app/page.tsx`, About, Platforms, Contact, navigation, and footer source were not
modified.

The homepage still renders `commercialCapabilities`. That eight-item list and its
wording were left unchanged. The Technology page uses a separate
`technologyCapabilities` list so the approved homepage content is preserved.

## 5. Commercial capability expansion

The section label remains `FOR CLIENTS`. The heading remains
`Custom Software & Systems Development`.

The Technology page now shows twelve capabilities:

1. Custom software
2. Web and mobile applications
3. Business operations systems
4. Workflow automation
5. Digital product development
6. Enterprise dashboards
7. Financial operations software
8. System integration
9. Ecommerce solutions
10. AI-powered applications
11. Data and analytics systems
12. Database and digital infrastructure

Each item uses the approved description. The existing blue top-border treatment
is retained. There are no icons, illustrations, or card shadows.

Layout results:

| Width | Columns |
|---|---|
| 1920, 1440, 1280, 1024 | 4 |
| 768 | 2 |
| 390, 360 | 1 |

These categories describe potential project capabilities. They do not claim
completed client engagements, guaranteed delivery, or regulated financial
services.

## 6. Industry section implementation

A new section is inserted after the commercial capabilities and before the
project process.

- Label: `SOLUTIONS ACROSS INDUSTRIES`
- Heading: `Technology for a Changing Business Landscape.`
- Supporting text: the approved sentence about operational needs, challenges and
  ambitions across industries

Eight prospective sectors are shown: Retail and ecommerce; Banking and financial
services; Hospitality and tourism; Transportation and logistics; Professional
services; Recruitment and workforce management; Education and institutions; and
Small and medium-sized enterprises.

The section uses the pale blue-gray mist background, a two-column divided list on
tablet and desktop, and a single column on mobile. It does not repeat the
commercial capability grid. No client logos, testimonials, client counts, or
case studies were added.

## 7. Development process refinement

The heading is now `From Concept to Implementation`.

Five stages are shown:

1. Discovery
2. Architecture & Design
3. Development
4. Testing & Validation
5. Deployment & Support

The connected timeline is preserved. From 1024 pixels the stages sit in one
horizontal row. Below that they stack as a vertical timeline so the five stages
remain readable on tablet and mobile.

The project inquiry button is retained. The qualification now reads:

> Project scope, feasibility, delivery requirements and ongoing support are assessed individually.

No timelines, prices, or unconditional support commitments were added.

## 8. Triton Labs preservation

The dark research section is retained, including:

- Heading `Research. Experimentation. Innovation.`
- Existing introductory paragraphs
- Navy background and cyan accents
- Twelve numbered research capabilities, unchanged
- Experimental project inquiry panel
- Research project inquiry button
- Evaluation criteria: Feasibility, Research objectives, Technical requirements
- Experimental outcome qualification

Triton Labs remains described as the research and development division of Blue
Atlantic Technologies. It is not presented as an independent company, and no
existing external research partnership is claimed.

Hero screenshots before and after this phase are pixel-identical on desktop and
mobile.

## 9. TRITON showcase changes

The previous text-only TRITON section is replaced with a compact showcase.

- Label: `AN INTERNAL RESEARCH EXAMPLE`
- Heading: `TRITON — Applied Intelligence Research`
- Description: the approved internal research description
- Research areas: Machine learning, Predictive modeling, Computational analysis,
  Intelligent decision support
- Logo: the existing approved TRITON logo from the Platforms page,
  `/brand/ecosystem/triton-logo.png`, with alternative text `TRITON logo`
- Disclosure: `TRITON is an internal research initiative and is not commercially available. It offers no public trading access and is not an investment, brokerage or advisory service.`
- Link: `Explore TRITON on the Platforms page →` to `/companies#triton`

Desktop composition is two columns. Mobile stacks the logo above the research
information. The showcase does not expose dashboards, performance, holdings,
model configurations, broker integrations, credentials, or proprietary research
details.

Clicking the Platforms link landed on `/companies#triton`, with the TRITON
heading 80 pixels from the top of the viewport, below the sticky header.

## 10. Client invitation implementation

A closing section is inserted immediately before the existing footer.

- Heading: `Let's Build What's Next.`
- Supporting text: the approved invitation
- Primary button: `Discuss a Technology Project`
- Secondary button: `Discuss a Research Project`

Both buttons use the existing inquiry destinations:

- `mailto:contact@blueatlantic.co?subject=Technology%20project%20inquiry`
- `mailto:contact@blueatlantic.co?subject=Research%20project%20inquiry`

No form, external service, or new email address was introduced.

## 11. Metadata changes

Technology metadata description is now:

> Blue Atlantic Technologies develops custom software, digital systems and infrastructure, and business technology solutions for clients. Triton Labs undertakes research and experimental development.

The canonical URL remains `https://blueatlantic.co/technology`. The page title
remains `Technology | Blue Atlantic`.

## 12. Accessibility findings

| Check | Result |
|---|---|
| Heading hierarchy | One `h1`; no skipped levels |
| Keyboard focus | Visible 2px focus outlines |
| Inquiry and Platforms links | Named by their visible text |
| TRITON logo | Alternative text `TRITON logo` |
| Duplicate IDs | None |
| Reduced motion | Scroll behavior is `auto` when reduced motion is requested |
| Horizontal overflow | None at the tested widths |

Measured contrast at 1440 pixels:

| Sample | Ratio |
|---|---|
| Commercial capability text | 7.50:1 |
| Industry text | 6.43:1 |
| Process text | 7.50:1 |
| TRITON disclosure | 7.50:1 |
| Invitation supporting text | 8.12:1 |
| Research capability text | 17.35:1 |
| Experimental outcome note | 8.12:1 |

axe WCAG 2 A/AA, 2.1 A/AA, and 2.2 AA reported no violations at 390 and 1440
pixels.

## 13. Responsive layout results

Checked at 1920, 1440, 1280, 1024, 768, 390, and 360 pixels.

| Check | Result |
|---|---|
| Twelve commercial capabilities | Present at every width |
| Eight industry categories | Present at every width |
| Five development stages | Present at every width |
| Twelve research capabilities | Present and unchanged |
| TRITON logo | Loaded |
| TRITON disclosure | Visible |
| Horizontal overflow | None |
| Content clipping | None reported by the layout audit |

At 1024 pixels the five process stages remain in one row and wrap within their
columns. At 768 pixels and below the process uses the vertical timeline.

## 14. Link verification results

Forty-three internal, mailto, and external links were checked. All succeeded.

Technology inquiry buttons resolve to the existing technology and research
mailto subjects. The TRITON showcase link resolves to `/companies#triton`.
In-page Technology jumps to `#blue-atlantic-technologies` and `#triton-labs`
landed with the target 80 pixels from the top of the viewport.

## 15. Build and validation results

| Check | Result |
|---|---|
| `tsc --noEmit` | Passed |
| `eslint` | Passed |
| Production build | Passed in an isolated copy, BUILD_ID `0lFhIAgCr4mp_b8F8S61m` |
| Layout audit | 56 checks, no problems |
| Console errors or warnings | None |
| Internal and external links checked | 43, all successful |
| axe | No violations at 390 and 1440 pixels |
| Missing images | None reported |

The isolated production build compiled successfully. Static generation first
retried several routes after 60-second timeouts, then completed all 13 pages.

The project `.next` directory was not rebuilt. Its BUILD_ID remains
`t3P1VI-0wmZsZf9MkvcDu`. Port 3000 continued to serve the existing project build.

No automated unit-test script is defined in `package.json`. No testing framework
was added.

## 16. Other-page regression comparison

Home, About, Platforms, Contact, and Legal were captured at 1440 pixels before
and after the change. Each pair is pixel-identical: 0.000% differing pixels.

The homepage still shows the eight original commercial capability titles and
descriptions, and still shows the first eight research capabilities. Technology
page changes do not appear on Home.

## 17. Screenshot inventory

Baseline captures:

- `docs/ba-web-03e-screenshots/before/`

After captures:

- `docs/ba-web-03e-screenshots/after/`

The after set includes full desktop and mobile Technology pages, and desktop and
mobile captures of the hero, commercial capabilities, industries, process,
Triton Labs, experimental inquiry panel, TRITON showcase, and closing invitation.
Regression captures of Home, About, Platforms, Contact, and Legal are included
in both folders.

## 18. Local review URL

http://localhost:3200

That port is serving the BA-WEB-03E production build `0lFhIAgCr4mp_b8F8S61m`
from an isolated copy. The Technology page on that port contains
`From Concept to Implementation`, `Technology for a Changing Business Landscape.`,
and `Let's Build What's Next.` It does not contain the previous heading
`How a project runs`.

Ports 3000 and 3100 were left unchanged. The temporary validation server on port
3202 was stopped after review moved to port 3200.

## 19. Outstanding limitations

The homepage continues to use the previous eight commercial capability
descriptions so that Home content stays aligned with the BA-WEB-03D baseline.
The expanded twelve-item wording appears on the Technology page.

The isolated production build completed after static-generation retries. The
resulting pages served without console errors.

Owner acceptance is still required before merge, push, or production deployment.

## 20. Owner acceptance requirements

Please review `http://localhost:3200/technology` and confirm:

- The preserved hero
- The twelve commercial capabilities
- The Solutions Across Industries section
- The five-stage process
- The preserved Triton Labs section
- The TRITON showcase, logo, disclosure, and Platforms link
- The closing invitation and its inquiry destinations
- That Home, About, Platforms, and Contact remain acceptable

## 21. Unrelated repositories

Only the Blue Atlantic corporate website repository was modified. The Tropicart,
Tropicash, EliteHire Pro, Sentinel, Talkledger, and TRITON application
repositories were not modified.

## 22. Merge, push and deploy

Nothing was merged, pushed, or deployed.
