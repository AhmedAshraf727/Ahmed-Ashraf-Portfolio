# Technical architecture

## Stack

| Choice | Why |
|---|---|
| Astro 7, static output | Pages are finished HTML. Only the interactive parts ship JavaScript, and any static host works. |
| TypeScript | Content is typed, so a missing field fails the check instead of the page. |
| GSAP and ScrollTrigger | Only for the PACIP scroll scene, and only downloaded when a visitor gets near it. |
| Canvas 2D | The hero field draws up to about 740 sprites a frame. Three.js would add weight without changing the result. |
| Native scrolling | Smooth-scroll libraries take over the wheel and hurt accessibility. The scene eases its own progress instead. |
| Plain CSS with tokens | The design is specific enough that utility classes would not save work. |

Next.js was considered. Nothing here needs a server or client-side routing, so it would only add JavaScript.

## Folders

```
src/content/      everything the site says (edit here)
src/lib/          search engine, index builder, dates, urls
src/scripts/      hero field, search box, PACIP scene
src/components/   page sections, and figures/ for the diagrams
src/layouts/      page shell, metadata, theme
src/pages/        routes: home, work/[slug], ar, 404, search index, robots
tests/            search and content tests
scripts/          browser checks, screenshots, share image
```

## Search

`build-index.ts` turns every fact in `src/content` into an entry at build time: TF-IDF weights, plus a 3D position from multidimensional scaling so similar entries sit together. `search.ts` compares a query with the entries by cosine similarity in the browser, with a short synonym list. There is no language model and nothing leaves the page. The site says so.

## Contact form

Posts to EmailJS with the same public service, template and key as the previous site. These identifiers are meant to be public. To limit abuse, restrict allowed origins in the EmailJS dashboard.

## Notes

- Internal links go through `url()` because the site lives under `/Ahmed-Ashraf-Portfolio/`.
- Without JavaScript, all content, the diagram and the example search results are still there.
