# ÄGAPĒ Music

This directory contains the public site at [agapemusic.us](https://agapemusic.us/). The review site is a separate Cloudflare deployment.

Use Node 20.9 or later. Run `npm ci` and `npm run dev` from this directory. Run `npm run build` for a static export in `out/`. A push to `master` publishes that export with the GitHub Pages workflow in the repository root. Keep `public/CNAME` set to `agapemusic.us`.

## Editing the live design

The homepage and section pages share `src/components/site/Publication.tsx`. Update content in the same directory.

- `catalogue.ts` holds show dates, ticket URLs, flyer crops and resident bios. Shows leave the calendar, ticket menu and Up next at 4 a.m. New York time the following morning and move to Recent shows. For a multi-night event, set `hideAfterISO` to the final night.
- `Schedule.tsx` shares the live schedule across the site. The featured festival uses `lastNightISO` in `options.ts` for the same cutoff. Its banner is in `Calendar.tsx`.
- `Hero.tsx` holds the symbol and tagline. `brand.css` loads the supplied typeface. The supplemental font files can be rebuilt with `scripts/macrons.py`.
- `Media.tsx` controls the portraits, videos and gallery. Each festival photo uses the same numbered filename for the regular, thumbnail and full-screen images.
- `Editorial.tsx` holds the contact, footer and terms text. `PrivacyPolicy.tsx` contains the draft policy.

Keep preview controls and alternate designs out of the public build.
