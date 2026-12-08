# Changelog

All notable changes to this site are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Brochure site for Mountain Innovation at mountainin.com: home, Hardware, Software,
  About, Contact and 404 pages, in the logo's black, white and yellow.
- `src/data/site.ts` as the single source for contact details, services, founder
  credentials and the "division of Carefree Investments LLC" wording.
- `npm run brand` to generate the favicon, Apple touch icon, Open Graph image and
  on-dark logo from `src/assets/logo.png`.
- Organization JSON-LD (with parent organization), sitemap, `robots.txt` and
  `CNAME` for the custom domain.
- GitHub Pages deploy workflow (`.github/workflows/deploy.yml`) on push to `main`.
