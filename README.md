# Barkath Nishar S — Portfolio

A responsive, single-page personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. For example, from this folder:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000/>. The original résumé PDF is included in the root and linked from the hero download button.

## What's included

- Mobile-first layout, sticky glass navigation, keyboard-accessible mobile menu, and active-section indicator.
- Four local-clock themes: morning (05:00–10:59), afternoon (11:00–15:59), evening (16:00–18:59), and night (19:00–04:59). Visitors can choose Auto or a fixed theme; the choice is remembered in local storage when available.
- Reduced-motion support, scroll reveals, responsive decorative CSS atmosphere, and backdrop-filter fallbacks.
- About, skills filters, experience, education, projects, certifications, and contact details based on the provided résumé.
- SEO description, Open Graph metadata, Person structured data, SVG favicon, social preview artwork, `robots.txt`, and `sitemap.xml`.

## Project layout

```text
.
├── index.html                         # Page content, metadata, structured data
├── README.md                          # Setup, deployment, and maintenance notes
├── robots.txt                         # Crawler rules and sitemap location
├── sitemap.xml                        # Single-page sitemap; replace its example domain
├── Barkath_Nishar_ATS_Resume.pdf      # Downloadable résumé
├── assets/
│   ├── icons/favicon.svg              # Browser icon
│   └── images/og-cover.svg            # Social sharing artwork
├── css/
│   ├── style.css                      # Existing portfolio layout and components
│   ├── themes.css                     # Theme palettes and interpolated color tokens
│   ├── animations.css                 # Entrance/reveal motion and reduced-motion rules
│   └── atmosphere.css                 # Mobile-first glass, sky, and responsive refinements
└── js/
    ├── theme.js                       # Local-time themes, manual override, persistence
    ├── interactions.js                # Accessible menu and pointer-aware hero detail
    └── main.js                        # Scroll reveals, active navigation, skill filters
```

## Publish the site

This is a static website. Publish the contents of this folder using a static host such as GitHub Pages, Netlify, Cloudflare Pages, or any standard web server. Do not upload only `index.html`: the CSS, JavaScript, résumé, and assets are required too. There is no `npm install`, compilation, or server-side form endpoint.

### Before launch

1. Choose the final public HTTPS URL (for example, `https://portfolio.example`).
2. In `sitemap.xml`, replace `https://example.com/` with the exact canonical homepage URL. Keep the trailing slash if that is how the host serves the root page.
3. In `robots.txt`, replace `https://example.com/sitemap.xml` with the matching sitemap URL.
4. Update the `<loc>` URL if the site will live below a path, such as `https://portfolio.example/barkath/`.
5. Upload the site and open the live page, résumé download, favicon, and social preview asset to confirm the host paths work.
6. Submit the live sitemap URL to Google Search Console or other search-engine webmaster tools if you use them.

The sitemap contains one URL because this is a single-page site. Section links use in-page fragments and are not separate sitemap pages. If the deployment URL changes, update the sitemap and `robots.txt` together. The current example domain is intentionally a placeholder and must not be used as the production sitemap URL.

## Content and contact updates

- Edit the page copy, navigation, project details, résumé link, page description, Open Graph values, and Person structured data in `index.html`.
- Keep project links limited to verified repositories or live demos; none were supplied with the résumé, so no external project URLs are fabricated.
- The contact email, phone number, and LinkedIn address are résumé details. Update the visible link and structured data if any change.
- Replace `assets/images/og-cover.svg` if you want different sharing artwork. Some social platforms require a raster preview image; if a platform rejects SVG, supply a PNG or JPEG and point `og:image` to its absolute deployed URL.
- The two type families load from Google Fonts when online. System fallbacks remain available when fonts cannot load.

## Theme and browser notes

Theme changes use the visitor's device clock, not a location request. A small inline script sets the initial palette before the page paints; `js/theme.js` then manages the selector and next clock boundary. Auto mode updates at 05:00, 11:00, 16:00, and 19:00 local time. If local storage is unavailable, the page still works and uses the automatic theme for that visit.

Glass blur is progressive enhancement. Browsers without `backdrop-filter` receive more opaque surfaces for legibility. Visitors who enable reduced motion get static atmosphere and visible page content.

## Quick launch checks

- Test the homepage at narrow and wide viewport sizes, including 320px and 1440px.
- Try keyboard navigation, the mobile menu, skill filters, all theme choices, and project detail disclosures.
- Verify the résumé download and `mailto:`, `tel:`, and LinkedIn links.
- Check that the sitemap and `robots.txt` use the real public HTTPS domain after deployment.
- Recheck browser console errors and external font availability on the deployed host.