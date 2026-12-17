# Developer Portfolio

A static, no-build portfolio for GitHub Pages. All content and styling options live in [config.js](config.js).

## Skills logos

`skills.items` in `config.js` fills the scrolling logo bar in the top bar (and the strip in the About section on smaller screens). Each item is `{ name, icon }`:

- `icon` as a [Simple Icons](https://simpleicons.org) slug (e.g. `react`, `figma`) loads a logo in the colour set by `skills.color` (hex without `#`)
- `icon` as a path or URL (e.g. `assets/logo.svg`) loads that image as-is

## Customize

- Colors and fonts: `theme` in `config.js`
- Headline (wrap words in `*asterisks*` for the gradient) and buttons: `hero`
- Email / Discord / GitHub and the note above them: `contact` (clicking the email or Discord cards copies them)

## Deploy on GitHub Pages

Name the repo `<username>.github.io`, push to `main`, then enable Pages (Settings → Pages → Deploy from branch → `main` / root).

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.
