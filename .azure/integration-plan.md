# Integration hand-off

## Frontend
- Project folder: workspace root (`.`)
- Framework: Astro + TypeScript; static output in `dist/`
- Install: `npm install`
- Build: `npm run build`
- Dev: `npm run dev`
- Check: `npm run check`
- Preview: `npm run preview`
- Data/API seam: none; all pages are static content.
- Mock files to remove: none. Placeholder copy and gallery panels are explicitly editorial placeholders, not mock API data.

## Backend and API
- Backend: none (approved frontend-only static site)
- Run/build/port/health endpoint: not applicable
- API route inventory: none

## Database and migrations
- Database: none
- Migration tool/directory and connection environment variables: not applicable
- Seed data: none; no schema or database is required.

## Shared types
- Shared package or typed-client alias: none

## Services
- Essential: static Astro website.
- Enhancement: Azure Blob Storage for future school-approved media, if adopted; not needed to build or run this site.

## Publication notes
- Update `site` in `astro.config.mjs` from `https://example.org` to the verified production domain before publishing.
- No official photographs or logo were present. Replace placeholders only with school-approved assets and verified content.
