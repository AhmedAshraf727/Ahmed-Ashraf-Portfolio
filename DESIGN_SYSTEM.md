# Design system

## Idea

Black and white, with one light. The page, text, buttons and data are black, white and grey. Gold appears only where the visitor has asked for something: a search result, a selected skill, a matched dish. There are two themes, dark by default, and a button in the header switches between them and remembers the choice.

The first version used an Egyptian blue ground. It was replaced on 27 December 2026 at Ahmed's request.

**Voice:** first person, plain verbs, specific facts. No claims without something on the site behind them.

## Monogram

Ahmed and Ashraf both start with alif in Arabic, a single upright stroke. Two alifs lean together to form a Latin A, and the hamza becomes its crossbar. Source: `src/components/Mark.astro`.

## Colour

Tokens live at the top of `src/styles/global.css`.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--ground` | `#0a0a0a` | `#ffffff` | Page |
| `--ground-raised` | `#191919` | `#f1f1f1` | Panels, contact |
| `--ground-deep` | `#121212` | `#f7f7f7` | Alternate bands |
| `--ink` / `--ink-soft` | `#f7f7f7` / `#b4b4b4` | `#0a0a0a` / `#555555` | Text |
| `--accent` | `#ffffff` | `#0a0a0a` | Main buttons, active lines |
| `--lit` | `#ffd166` gold | `#a35c00` | Search results, selected skill, focus ring |
| `--held` | `#ff8a6b` | `#b8371a` | Errors and held-back data |
| `--c-project` | `#f2f2f2` | `#141414` | Data: projects |
| `--c-experience` | `#a6a6a6` | `#5e5e5e` | Data: experience |
| `--c-learning` | `#6f6f6f` | `#8a8a8a` | Data: learning |

The data shades differ in lightness only, so they do not depend on colour vision. Gold is not used as decoration. Project screenshots keep their own colours.

## Type

- **Kufam** for headings and names. It was designed for Arabic and Latin together, starting from early Kufic inscriptions, so both languages share one voice.
- **Hanken Grotesk** for English text, **Cairo** for Arabic text.

All fonts are served from the site itself.

## Motion

Each animation shows something about the work:

| Where | What moves | What it says |
|---|---|---|
| Hero | Points gather; a search lights the nearest facts | How retrieval works |
| PACIP | Scrolling moves menus through capture, validate, match, publish | How a price becomes trustworthy |
| Project figures | Each draws itself once | How that system works |
| Career chart | Bars grow along one time axis | Order and overlap |
| Skills | A line runs from the skill to its evidence | Where it was used |
| Case studies | The system line draws in reading order | The path data takes |

Page changes, the menu, buttons and certificate rows respond to the visitor. With reduced motion switched on, every scene shows its finished state.
