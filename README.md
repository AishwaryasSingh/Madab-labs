# Madhav Labs website

Run `npm run build`, then `npm start`. The preview opens at http://localhost:5173.

The supplied `Madhav Labs Circuit Logo.png` is the original artwork. Web-ready wordmarks, circuit marks, and browser icons are in `assets/brand/`. `scripts/prepare-brand.py` regenerates those assets with Pillow.

Contact details can be supplied later through environment variables. Set these before building:

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | The confirmed website origin, used for canonical links and the sitemap. Defaults to the local preview. |
| `CONTACT_EMAIL` | Shows email contact links when supplied. |
| `WORKSPACE_URL` | Shows a workspace login when supplied. Defaults to the interactive demo. |
| `LINKEDIN_URL` | Shows the confirmed company profile when supplied. |
| `DEMO_BOOKING_URL` | Adds a booking link beside the demo form. |

The server accepts demo and beta requests at its own `/api/website/` endpoints. Until `DEMO_ENDPOINT` and `BETA_ENDPOINT` are configured, requests are saved to `.local/requests.ndjson` for local review. This directory is blocked from HTTP access. Endpoint variables are read when the server starts; no external requests are made by default.

Pages and content are editable in `src/`. The build regenerates all pages, metadata, guides, and the sitemap. The sharing image is captured from `assets/social-preview.html` at 1200 × 630 pixels after building.
