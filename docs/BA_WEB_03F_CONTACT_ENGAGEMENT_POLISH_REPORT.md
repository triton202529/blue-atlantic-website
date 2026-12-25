# BA-WEB-03F: Contact and corporate engagement polish

**Classification: `BA_WEB_03F_CERTIFIED_PENDING_OWNER_ACCEPTANCE`**

The Contact page refinement and the approved WhatsApp channel are implemented
and validated on the local review build. Website link construction and browser
navigation were verified. Actual WhatsApp account ownership and message delivery
were not verified and still require owner testing. Nothing was merged, pushed,
or released to production. Owner acceptance is still required.

## 1. Executive summary

The Contact page now presents email and WhatsApp as two clear corporate contact
methods. The Caribbean beach photograph, navy split-screen hero, and heading
`Start the Conversation.` are preserved. The three inquiry cards are expanded
with the approved titles, descriptions, categories, and email buttons. The
closing instructions replace the previous email-application explanation.

The global footer CONTACT column now shows the corporate email, the WhatsApp
number, and Legal information. WhatsApp complements email. No contact form,
chat widget, paid messaging API, or backend was added.

Home, About, Platforms, and Technology page content above the footer remains
aligned with the BA-WEB-03E baseline.

## 2. Baseline and final commits

| Item | Value |
|---|---|
| Repository | `blue-atlantic-website` |
| Local workspace | `C:\Users\akimw\blueatlantic` |
| Starting branch | `ba-web-03e-technology-services-polish` |
| BA-WEB-03E implementation | `4918d783f70476d691b54503cf78c77a26bc9077` |
| BA-WEB-03E report | `dd1888ce60ce7db06ac2e6ee669d319291a1033b` |
| Final branch | `ba-web-03f-contact-engagement-polish` |
| Implementation commit | `a7c31e4c394576169ccd01d2fa1220d63473d202` |
| Report commit | the commit that adds this file |
| Push, merge, production deploy | not done |

The nested untracked `blueatlantic/` folder was left untouched and was not
staged. Port 3200 was serving the BA-WEB-03E review build at the start of this
work. Ports 3000 and 3100 were left running.

## 3. Files changed

- `app/contact/page.tsx`
- `app/globals.css`
- `components/SiteFooter.tsx`
- `components/WhatsAppIcon.tsx`
- `lib/site.ts`
- `lib/inquiries.ts`
- `docs/ba-web-03f-screenshots/`
- `docs/BA_WEB_03F_CONTACT_ENGAGEMENT_POLISH_REPORT.md`

Home, About, Platforms, Technology, Legal, and navigation source were not
modified. The homepage still renders the original `inquiryPaths` titles,
descriptions, and calls to action. Contact uses a separate
`contactInquiryPaths` list so the approved Contact card copy does not change
Home.

## 4. Contact page changes

### Hero

Preserved:

- Caribbean beach photograph
- Navy background
- Split-screen composition
- Existing typography
- Heading `Start the Conversation.`

Updated supporting paragraph:

> Tell us about a project, a research challenge, a business opportunity or a potential partnership.

Two contact options are presented:

- Email us — `mailto:contact@blueatlantic.co`
- Chat on WhatsApp — `+1 (869) 767-2334`, with a WhatsApp icon and restrained green accent

The page does not display online status, guaranteed response times, or 24-hour
availability.

### Inquiry categories

The heading remains `What can we help with?`. The three-column desktop layout
and smaller-screen stacking are preserved.

| Card | Button | Primary subject |
|---|---|---|
| Technology Projects | Discuss a Technology Project | `Technology project inquiry` |
| Research & Innovation | Discuss a Research Project | `Research project inquiry` |
| Corporate & Strategic Partnerships | Contact Blue Atlantic | `Corporate inquiry` |

Each card lists five approved inquiry categories. Each category opens
`mailto:contact@blueatlantic.co` with that category as the subject.

At 1440 pixels the three cards measured 550 pixels high, and the primary
buttons shared the same top position.

### Closing instructions

The closing text is:

> When contacting us, please include your name, organization where applicable, and a brief description of your inquiry. You may also reach us directly by email or WhatsApp.

Accessible email and WhatsApp links follow that paragraph. No contact form was
added.

## 5. WhatsApp configuration and verification

Contact details are centralized in `lib/site.ts`.

| Item | Value |
|---|---|
| Display number | `+1 (869) 767-2334` |
| International number | `18697672334` |
| Click-to-chat base | `https://wa.me/18697672334` |
| Prefill message | Hello Blue Atlantic, I would like to learn more about your services or discuss a potential business opportunity. |

Constructed destination:

```text
https://wa.me/18697672334?text=Hello%20Blue%20Atlantic%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services%20or%20discuss%20a%20potential%20business%20opportunity.
```

The same destination is used by the Contact hero, the closing links, and the
global footer. External WhatsApp links use `target="_blank"` and
`rel="noopener noreferrer"`. Accessible names include
`(opens WhatsApp in a new tab)`.

Verification results:

| Check | Result |
|---|---|
| Link construction and URL encoding | Verified |
| International number | Verified as `18697672334` |
| Desktop browser navigation | Verified. `wa.me` reached WhatsApp's `Share on WhatsApp` page showing `+1 869-767-2334` and the prefilled message |
| Mobile user-agent navigation | Verified in a mobile browser profile. The same WhatsApp share page loaded |
| Actual WhatsApp account ownership | Not verified |
| Actual message delivery | Not verified. No message was sent |
| Owner testing still required | Yes |

The WhatsApp page offered `Open app` and `Continue`. Those actions were not
taken, and no WhatsApp message or email was sent.

## 6. Email routing verification

The corporate email remains `mailto:contact@blueatlantic.co`.

Verified destinations:

- Contact hero email
- Closing email link
- Footer email
- Header Connect control, which remains email-only
- All fifteen Contact category subjects
- Primary buttons for technology, research, and corporate inquiries

The homepage inquiry buttons continue to use the existing technology, research,
and corporate subjects. No email was sent.

## 7. Global footer

Under CONTACT, every page now shows:

- `contact@blueatlantic.co`
- `WhatsApp: +1 (869) 767-2334`
- Legal information

The WhatsApp entry opens the approved click-to-chat destination and includes a
small WhatsApp icon. Other footer columns, branding, navigation, and copyright
are preserved.

The footer grid was adjusted at the desktop breakpoint so the longer WhatsApp
line does not clip the wordmark or the Technology heading. At 1024 pixels the
WhatsApp label wraps onto a second line and the phone number remains intact.

## 8. Responsive and accessibility results

The layout audit covered 360, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels
across Home, About, Platforms, Technology, Contact, Legal, and the not-found
page.

| Check | Result |
|---|---|
| Layout checks | 56 |
| Layout problems | 0 |
| Console errors or warnings | 0 |
| axe violations at 390 and 1440 | 0 |
| Contact cards at 1440 | Equal height, aligned buttons |
| Tablet and mobile Contact | Cards stack; contact methods remain readable |
| Keyboard focus | Visible 2px outlines on Contact links, including email and WhatsApp |
| External-link security | WhatsApp and existing external destinations use `noopener noreferrer` |

Measured contrast on the Contact page:

| Element | Ratio |
|---|---|
| Hero supporting text | 9.31:1 |
| Hero email | 16.76:1 |
| Hero WhatsApp link | 12.06:1 |
| Channel labels | 9.31:1 |
| Card descriptions | 6.77:1 |
| Closing text | 7.5:1 |
| Closing links | 9.19:1 |
| Footer WhatsApp text | 9.31:1 |
| Footer WhatsApp icon | 12.06:1 |

## 9. Link audit

Fifty-one internal, mailto, asset, and external links were checked. All
succeeded. The WhatsApp destination returned HTTP 200 with
`target=_blank rel=noopener noreferrer`.

## 10. Regression results

Home, About, Platforms, Technology, and Legal were captured at 1440 pixels from
the BA-WEB-03E review build and the BA-WEB-03F build, with the footer hidden.
Each pair differed by 0.000%.

The homepage still shows:

- Technology projects
- Research projects
- Corporate and partnerships

with the BA-WEB-03E descriptions. Platform availability labels and external
platform destinations were unchanged. Legal content was unchanged. The only
expected visual change outside the Contact page is the footer WhatsApp entry.

## 11. Production build results

| Check | Result |
|---|---|
| `tsc --noEmit` | Passed |
| `eslint` | Passed |
| Isolated production build | Passed, BUILD_ID `njeQfOcmmvPwNyvJ1SKD5` |
| Static generation | 13 pages in 581 ms |
| Previously reported static-generation retries | Did not recur |
| Automated unit tests | No test script is defined in `package.json` |

The project `.next` directory was not rebuilt. Its BUILD_ID remains
`t3P1VI-0wmZsZf9MkvcDu`. Port 3000 continued to serve the existing project
build. Port 3100 was left running.

The isolated BA-WEB-03F builds compiled and generated all 13 pages without the
60-second static-generation retries reported for BA-WEB-03E.

## 12. Screenshot inventory

Baseline captures:

- `docs/ba-web-03f-screenshots/before/`

After captures:

- `docs/ba-web-03f-screenshots/after/`

The after set includes the Contact hero, inquiry categories, closing
instructions, updated footer, and full Contact page at desktop, tablet, and
mobile widths. It also includes desktop footers and full-page captures for
Home, About, Platforms, and Technology.

## 13. Owner review URL

http://localhost:3200/contact

That port is serving the BA-WEB-03F production build `njeQfOcmmvPwNyvJ1SKD5`
from an isolated copy. The Contact page contains `Chat on WhatsApp` and
`+1 (869) 767-2334`. The temporary validation server on port 3202 was stopped
after review moved to port 3200.

Ports 3000 and 3100 were left unchanged.

## 14. Remaining limitations

- WhatsApp link construction, encoding, and browser navigation were verified.
  Ownership of `+1 (869) 767-2334` and actual message delivery were not
  verified. The owner should send a test message from a real device.
- Email destinations and subjects were verified. No email was sent.
- Mobile WhatsApp behavior was tested with a mobile user agent in the desktop
  browser, not on a physical phone.
- At 1024 pixels the footer WhatsApp label wraps while the phone number stays
  on one line.
- The homepage continues to use the BA-WEB-03E inquiry card copy so Home
  content remains unchanged.
- No automated unit-test script exists in this repository.

## 15. Owner acceptance requirements

Please review `http://localhost:3200/contact` and confirm:

- The preserved hero photograph, navy layout, and heading
- The updated supporting paragraph
- Email and WhatsApp presentation in the hero
- The three expanded inquiry cards and their email subjects
- The closing instructions and both direct contact links
- The footer WhatsApp entry on Contact and on the other pages
- That Home, About, Platforms, and Technology remain acceptable
- A real WhatsApp test from the approved number, which this review did not send

## 16. Unrelated repositories

Only the Blue Atlantic corporate website repository was modified. The Tropicart,
Tropicash, EliteHire Pro, Sentinel, Talkledger, and TRITON application
repositories were not modified.

## 17. Merge, push and deploy

Nothing was merged, pushed, or deployed. BA-WEB-04 has not been started.
Owner acceptance is still required.
