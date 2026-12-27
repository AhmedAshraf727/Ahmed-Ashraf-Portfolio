# Ahmed Ashraf, portfolio

Static site built with Astro and TypeScript. English at `/`, Arabic at `/ar/`, case studies at `/work/<project>/`.

## Run it

Needs Node 22.12 or newer.

```
npm install
npm run dev        # http://localhost:4321/Ahmed-Ashraf-Portfolio/
npm run build      # output in dist/
npm run preview    # serves the build
```

Checks:

```
npm test           # search and content
npm run check      # types
npm run qa         # browser checks; needs "npm run preview" running and Chrome installed
```

## Update the content

Everything is in `src/content/`. Sections, the career chart, the skills evidence and the search index all update from it.

| To change | Edit |
|---|---|
| Intro, about text, email, links | `profile.ts` |
| Jobs, internships, degree | `experience.ts` |
| Certificates | `certificates.ts` (`main: true` puts one in the large list) |
| Skills | `skills.ts` (`usedIn` lists the ids of projects, roles or certificates that prove it) |
| Projects | `projects.ts` |
| Disease model scores | `scores.ts` |
| Arabic page | `ar.ts` |
| CV | Replace `public/Ahmed-Ashraf-AI-Engineer-CV.pdf`, keeping the name |

### Add a project

1. Copy an object in the `projects` array and change its `slug` and text. Its page, card, sitemap entry and search results are created for you.
2. Pick a `figure`: `pacip`, `rag`, `scores`, `matrix` or `report`. To draw a new one, add a component in `src/components/figures/`, then add its name in `types.ts` and `Figure.astro`.
3. For screenshots, put PNG files in `src/assets/projects/` and list them under `media`. They are resized and converted automatically.
4. Run `npm test`.

Smaller projects go in `smallProjects` in the same file.

## Deploy

**GitHub Pages, current address.** The workflow in `.github/workflows/deploy.yml` tests, builds and publishes each push to `main`. The repository setting this needs is Settings, Pages, Source: "GitHub Actions".

**Your own domain, Vercel, Netlify or Cloudflare Pages.** Build command `npm run build`, output folder `dist`, with two environment variables:

```
SITE_URL=https://your-domain.com
BASE_PATH=/
```

## The previous site

It is on the `old-site` branch.

More: [design](DESIGN_SYSTEM.md), [architecture](TECHNICAL_ARCHITECTURE.md).
