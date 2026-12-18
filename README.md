# Developer Portfolio

A static, no-build portfolio for GitHub Pages. All content and styling options live in [config.js](config.js).

## Skills logos

`skills.items` in `config.js` fills the scrolling logo bar that opens the top bar. Each item is `{ name, icon }`:

- `icon` as a [Simple Icons](https://simpleicons.org) slug (e.g. `react`, `figma`) loads a logo in the colour set by `skills.color` (hex without `#`)
- `icon` as a path or URL (e.g. `assets/logo.svg`) loads that image as-is

## Customize

- Colors and fonts: `theme` in `config.js`
- Headline (wrap words in `*asterisks*` for the animated gradient) and buttons: `hero`; the typewriter lines and speed are `hero.roles`, `typeMs`, `deleteMs`, `holdMs`
- Gradient colours: `theme.gradient` (first colour is looped back automatically)
- Projects page (`/projects`): add one object to `projects.items` in `config.js` and it gets its own full-screen slide, a dot in the selector and a detail page automatically (`id`, `title`, `category`, `summary`, `text`, `image`, `color`, `stats`, `link`)
- Email / Discord / GitHub and the note above them: `contact` (clicking the email or Discord cards copies them)

## Deploy on GitHub Pages

Name the repo `<username>.github.io`, push to `main`, then enable Pages (Settings → Pages → Deploy from branch → `main` / root).

## Preview locally

Run `npm run dev`. Pages use clean URLs (`/` and `/projects`, no `.html`), which the dev server and GitHub Pages both serve. Opening the files directly with `file://` will not resolve `/projects`.
