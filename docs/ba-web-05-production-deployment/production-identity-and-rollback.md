# BA-WEB-05 previous production identity and rollback readiness

Recorded before any production replacement. Rollback was not executed.

## Current public website

| Item | Observed value |
|---|---|
| Apex URL | `https://blueatlantic.co` |
| Status | 200 |
| Title | `Blue Atlantic | Caribbean Enterprise Infrastructure` |
| Identifying homepage heading | Building modern enterprise infrastructure for the Caribbean and beyond. |
| `www` | 307 to `https://blueatlantic.co/` |
| HTTP apex | 308 to `https://blueatlantic.co/` |
| Apex HSTS | `max-age=63072000` |
| Public Vercel alias | `https://blue-atlantic-website.vercel.app` serves the same earlier site |

The live website is still the earlier production release. The certified redesign is not publicly live.

## GitHub production deployment identity

| Item | Observed value |
|---|---|
| GitHub production deployment ID | `5815761142` |
| Source SHA | `a82e59573d0d1da4426bac8b1f6acaf26b522cf6` |
| Status | success |
| Created | 2026-08-09T05:19:50Z |
| Deployment URL | `https://blue-atlantic-website-qpso1iv4g-arkim-wallaces-projects.vercel.app` |

The unique `*.vercel.app` production deployment URL redirected unauthenticated requests to Vercel Authentication. The public corporate domain remained reachable without authentication.

Vercel CLI and dashboard access were not available. The Vercel deployment ID corresponding to the GitHub status was not independently read from the dashboard.

## Rollback paths prepared, not executed

### Primary rollback

If the new release later becomes publicly active and exhibits a material defect, restore the previous production deployment through Vercel’s supported rollback mechanism if that deployment remains eligible.

Owner-supplied dashboard observations previously showed an Instant Rollback control and 30-day production deployment retention. The current production deployment dates from 9 August 2026 and is still serving. Retention and Instant Rollback eligibility after a later replacement were not independently verified. The presence of an Instant Rollback control is not treated as proof that restoration will succeed.

### Secondary rollback

The previous production source remains available on GitHub as `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`.

A Git-based recovery can restore that source without force-pushing:

1. Confirm the public website is serving a defective new release.
2. Restore the previous production deployment through Vercel if eligible.
3. If dashboard rollback is unavailable, create a non-destructive revert or restoration commit on `main` that returns the tree to the previously deployed source, then allow the existing Git integration to deploy it.
4. Do not rewrite history, force-push, delete earlier deployments, or change DNS as a recovery shortcut.

The previous source’s deployment requirements are understood from the currently live earlier website: Next.js on the existing Vercel project, public domain `blueatlantic.co`, and no authorized hosting-plan change.

A reliable recovery path exists because the previous source remains on GitHub and the current public website is still operational. Dashboard rollback eligibility remains unverified.
