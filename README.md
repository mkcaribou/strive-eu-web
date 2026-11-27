# Strive EU impact page: interactive sections

Three add-ons for the Mastercard Strive EU impact page on caribou.global. They are built for the site's Sage 10 theme: Blade templates, Tailwind CSS 3.4 with the theme's own configuration, and Alpine.js 3.13. Internal draft. Do not share externally.

## What is in this folder

| Path | What it is |
|---|---|
| `index.html` | All three sections in page order. Loads Tailwind and Alpine from CDNs, so it needs an internet connection. Works on GitHub Pages. |
| `standalone.html` | The same page with styling and Alpine built in. Works offline and as a Claude artifact. Only fonts load from Google. |
| `components/<name>/` | Per section: the Blade markup, the Alpine module and a `preview.html`. |

## The three sections

Place them after the "Insights & learnings" cards, in this order.

1. **Uptake** (`strive-adopters`, Alpine component `striveAdopters`). Headline: "About half of the micro-businesses that tried a solution kept using it." A purple bar fills the whole width ("nearly 1,800 tried a solution"), then springs back to the share that kept using a solution and lands on "850+ kept using it". Plays once when the bar is 60% in view.
2. **What changed** (`strive-adaptations`, `striveAdaptations`). Headline: "Every innovator in the full grant cycle adapted its solution." The adaptation matrix: one row per innovator with a "from → to" line and four type markers. Column headers sort the list. Selecting a row opens the full story: proposal, what changed, end of program.
3. **Adventure** (`strive-adventure`, `striveAdventure`). Headline: "Follow the evidence that shaped [Winner F]." A choose-your-own-adventure in six calls. It opens straight on the first call, and an end screen shows the reader's score and where [Winner F] landed.

## Developer notes

- Put each Blade file in the theme's views and each JS file in `resources/scripts/blocks/`.
- Register the modules with Alpine:
  ```js
  Alpine.data('striveAdopters', striveAdopters);
  Alpine.data('striveAdaptations', striveAdaptations);
  Alpine.data('striveAdventure', striveAdventure);
  ```
- The adventure section carries `id="winner-adventure"`. [Winner F]'s row in the matrix links to it. Keep the id unique on the page.
- Plugins used: `collapse` (matrix rows). No GSAP, no other libraries, no custom CSS.
- Data-viz colors are set as arbitrary values: light purple `#BC9BCE`, lavender `#9278DD`, tangerine `#FF5533`, clover `#287F66`, naranja `#FFA31D`.
- All text and figures sit in data arrays at the top of each JS file, ready to move to ACF fields if needed.
- Motion: every animation has a still version for readers who prefer reduced motion. The uptake bar shows its final state without JavaScript. The matrix and the adventure render from data, so they need Alpine, which the theme loads on every page.

## Replace list

Innovator names are placeholders in this version: [Winner A] to [Winner I]. Product and partner names that would identify an innovator have been replaced with descriptions. The Caribou team holds the key. Swap the names back in the data arrays at the top of `striveAdaptations.js` and `striveAdventure.js`, and in the two Blade files, once the names are cleared for publication. No images or external links.

## Checks run

Run against the caribou-website-addon checklist on 27 November 2026.

- Theme palette and typography classes only. No `h1`. No text size classes on paragraphs, list items or headings.
- Square edges throughout. No shadows. No `w-screen`, `fixed` or negative margins.
- Repeated content rendered from data arrays with `x-for`.
- One Alpine module per section. No globals. Safe to use more than once on a page.
- Keyboard focus styles, ARIA states and a reduced-motion path in every section.
- No horizontal scroll at 375px or 1440px. No console errors.

## Figures

Rounded figures only: "nearly 1,800" tried and "850+" kept using a solution, by June 2026 (exact: 857 of 1,758, including two later innovators funded through a separate instrument). Each innovator defined trial and adoption in its own terms. One innovator's count froze in October 2025, so the totals are a floor. The source is the Strive EU evaluation's verified uptake reference (`Uptake metrics/final-uptake-figures.md` in the evaluation folder).

## Sharing with GitHub Pages

1. Create a repository under your GitHub account and add this folder's contents at its root.
2. In the repository settings, open Pages and choose "Deploy from a branch" with the main branch and the root folder.
3. After a minute, `index.html` is live at the Pages address. Send colleagues that link. Use `standalone.html` if CDN access is blocked.
