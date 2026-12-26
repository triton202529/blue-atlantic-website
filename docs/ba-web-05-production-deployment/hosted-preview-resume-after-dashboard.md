# Hosted preview resume after owner dashboard evidence

Date of checks: 26 December 2026 UTC.

## Owner-supplied dashboard observations

The owner reported authenticated Vercel dashboard evidence for the existing preview. These observations were not independently re-read from the dashboard in this session.

| Item | Owner-supplied value |
|---|---|
| Project | `blue-atlantic-website` |
| Deployment status | Ready — Latest |
| Environment | Preview |
| Certified commit | `b78641d2ddb5a412e80dbf6e0e4086dbe41e8140` |
| Branch | `ba-web-04d-final-performance-hosting-verification` |
| Build duration | 28 seconds |
| Homepage thumbnail | Correct redesigned homepage |
| Web Analytics | Not Enabled |
| Speed Insights | Not Enabled |
| Build warnings | Three reported |
| Deployment configuration recommendations | Two reported |

The exact warning and recommendation texts were not included in the owner instruction and could not be opened from this session. They were therefore not classified as passed or as confirmed blockers.

A local isolated production build of the certified source completed without reported Next.js build warnings. That local result does not identify the three hosted warnings.

## Cursor browser access

Cursor used a separate browser session from the owner's authenticated Vercel dashboard.

Attempted URL:

`https://blue-atlantic-website-g88kvs3ko-arkim-wallaces-projects.vercel.app`

Result:

- Unauthenticated request still returned HTTP 302 to Vercel SSO
- Cursor browser remained on the Vercel login page
- Hosted preview pages were not rendered in this session

Dashboard access and the homepage thumbnail are not treated as completed website verification.

## Required next evidence

One of the following is required before production integration:

1. Interactive Vercel authentication in the Cursor browser, after which hosted preview routes can be verified here.
2. Explicit owner confirmation of the hosted preview website review, covering the six public routes and the remaining hosted checks.

The warning and recommendation texts are also required to determine whether any hosted warning is a genuine production blocker.
