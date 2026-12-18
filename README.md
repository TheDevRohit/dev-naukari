# Job Portal (Next.js)

A fast, static job board: job list with search and filters, job detail pages with Google for Jobs schema, categories, job types, companies, blog, legal pages, cookie banner, and ad slots for **Adsterra** now and **AdSense** later.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # creates the out/ folder (plain HTML, upload anywhere)
```

## 1. Change the name and domain
Open `site.config.js` and change `name`, `domain`, `url` and `contactEmail`.

## 2. Turn on Adsterra ads
1. In Adsterra: **Websites → Add website**, then create these codes: *Banner 728×90*, *Banner 320×50*, *Banner 300×250*, and optionally *Native Banner*.
2. Each banner code has a line like `'key' : 'abc123...'`. Paste each key into `site.config.js → ads.adsterra`.
3. For the Native Banner, paste the `src` of its script and the `container-...` id.
4. Set `showPlaceholders: false`, then build and deploy.

Where the ads show:
| Place | Unit |
|---|---|
| Below the header on every page | 728×90 (320×50 on phones) |
| **Sticky bar at the bottom of every page** (visitors can close it) | 728×90 (320×50 on phones) |
| After every 6 jobs in the list, and on the home page | Native |
| Job detail: under the info tiles, in the middle of the text, in the sidebar | 728×90, Native, 300×250 |

## 3. Switch to AdSense later
1. Put your `ca-pub-...` id in `site.config.js → ads.adsense.client`, and the ad-unit slot ids in `slots`.
2. Edit `public/ads.txt`: remove the `#` and put in your own pub id.
3. Change `provider: "adsterra"` to `provider: "adsense"`. Every ad slot switches at once.

## 4. Jobs
Jobs live in `data/jobs.json` (274 jobs right now):
- **68 from your WhatsApp group.** Each has the recruiter's email, phone number or official link, so it gets "Apply via Email" with a ready subject and body.
- **206 from Himalayas** (Flutter, mobile, web and freelance). These come from the public Himalayas API, which has rules:
  1. The Apply button must use their link unchanged (it already does).
  2. Each job must credit Himalayas as the source (it already does).
  3. Don't send these jobs to Google Jobs. This is why they have no JobPosting schema; only the WhatsApp jobs do.
  4. Remove jobs once they expire. The site hides any job whose `validThrough` date has passed, both at build time and in the browser. Rebuild at least once a week.

Every job has a `group` field (`whatsapp`, `flutter`, `mobile`, `web`, `freelance`) and a `source`.

From a WhatsApp export:
```bash
npm run import:whatsapp -- "WhatsApp Chat with Jobs Group.txt"
```
This writes `data/jobs-draft.json`. Check each draft, write the summary and description in your own words, remove `_original`, then move the entries into `data/jobs.json` and rebuild.

Job fields: `title, company, category, jobType (Full Time | Part Time | Remote | Hybrid | Internship | Freelance | Contract), location, experience, salary {min, max, currency, period} or {text}, postedAt, validThrough, featured, summary, description, responsibilities[], requirements[], skills[], apply {url, email, phone, subject, howTo}, source {name, url}, noSchema`.

**Apply flow:** if a job has `apply.email`, the Apply button opens the visitor's mail app. The email is already addressed, has the subject (or the recruiter's required subject) and a body with the job details plus blank fields for the candidate (name, experience, CTC, notice period). Visitors can also copy the email address, the subject or the whole email.

## 5. Deploy (free)
- **Vercel:** push the folder to GitHub, then import it on vercel.com. It builds by itself.
- **Any hosting (Hostinger and similar):** run `npm run build` and upload the contents of `out/` to `public_html`.

Then submit `https://yourdomain/sitemap.xml` in Google Search Console.

## Notes
- Every job page includes `JobPosting` structured data, so jobs can show up in Google's job search box. Keep `validThrough` correct and remove expired jobs.
- Rewrite copied job posts in your own words. Copied text is the main reason job sites get rejected by AdSense.
- Never click your own ads.
# dev-naukari
