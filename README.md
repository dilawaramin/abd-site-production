# Mobility HQ

Next.js App Router site for on-site mobility equipment repairs, setup, and delivery across the Greater Toronto Area.

Run `npm install` and `npm run dev` for local development. Use `npm run lint` and `npm run build` to check changes.

## Service requests

The contact page prepares an email draft when online delivery is unconfigured. For direct delivery, set the following server environment variables on the deployment:

| Variable | Purpose |
| --- | --- |
| `MHQ_RESEND_API_KEY` | Resend sending key. |
| `MHQ_REQUEST_FROM` | Verified From identity, e.g. `Mobility HQ <requests@mhqcare.com>`. |
| `MHQ_REQUEST_TO` | Optional staff inbox override. Defaults to the published contact address. |
| `MHQ_CRM_WEBHOOK_URL` | Optional HTTPS endpoint for forwarding contact and scheduling fields after email delivery. Works with a webhook integration for HubSpot or another CRM. |
| `MHQ_CRM_WEBHOOK_TOKEN` | Bearer token for the CRM endpoint. The endpoint should deduplicate using the supplied request ID. |
| `NEXT_PUBLIC_MHQ_EMAIL` | Published contact address and confirmation reply address. Set this after the mailbox has been verified. |
| `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL` | Optional site-specific script URL from the Plausible installation snippet. Configure the `Call Tap` and `Service Request` goals. |

The online form accepts one JPEG, PNG, or WebP up to 3 MB. A request goes to the service inbox first. An optional customer email receives a receipt without a promised response time. CRM forwarding excludes the photo and free-text notes. Verify the inbox, confirmation delivery, and any CRM forwarding with a test request before enabling them on the public site. Production hosting should redirect HTTP to HTTPS and apply rate limits to `POST /api/service-request`.

## Content and voice

Lead with on-site mobility equipment service, including evenings and weekends. Use plain, calm, specific language. Tell customers what information to share and what happens next. Use confirmed availability and business facts when updating copy.

Service details and contact information live in `src/content/site.ts`. Equipment, service areas, audiences, FAQs, and illustrative work examples live in `src/content/guides.ts`. Photos under `public/home` and `public/about` are placeholders. Replace the references in `src/app/page.tsx`, `src/app/about/page.tsx`, and `src/content/guides.ts` when approved photos are available. Add reviews, names, certifications, insurance details, and references once verified and approved for publication.

The photos in `public/home/services` are sourced from [VA News](https://news.va.gov/125337/pop-up-pit-stop-provides-wheelchair-repair/), [Tiia Monto on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hospital_bed.jpg) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), resized and displayed cropped), and [Mathias Reding on Unsplash](https://unsplash.com/photos/a-white-van-parked-on-the-side-of-the-road-OL84QWu3Ong).

The homepage hero uses a [Movinglife ATTO Sport product image](https://movinglife.com/products/atto-sport-mobility-scooter), stored as `public/home/hero-mobility-scooter.jpg`.
