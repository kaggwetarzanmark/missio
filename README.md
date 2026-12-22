# Missio Dei Secondary School website

Static, responsive school information website built with Astro and TypeScript.

## Requirements

- Node.js 18.20.8+, 20.3.0+, or 22.0.0+
- npm

## Commands

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## Pages

- `/` Home
- `/about` About
- `/academics` Academics
- `/admissions` Admissions
- `/news` News & Events
- `/gallery` Gallery
- `/contact` Contact

## Content and assets

The website includes school identity artwork, photography, contact details, fee information and descriptions of school programmes. Confirm all factual details, image permissions and student-photo consent with the school before publishing, and keep time-sensitive fees and admissions information current. Do not add unsupported school history, leadership, results or programme claims.

The production domain is configured as `https://www.missiodeiss.com` in `astro.config.mjs`. Before launch, configure DNS for `www` and redirect the apex hostname to it over HTTPS. Submit `/sitemap.xml` in Google Search Console after the canonical hostname resolves. The sitemap is generated during the static build; `/news` remains excluded from the sitemap and has a `noindex` directive until current news content is published.
