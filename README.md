# Developer Portfolio

A static, no-build portfolio for GitHub Pages. All content and styling options live in [config.js](config.js).

## Service images

Each item in `services.items` takes an optional `image` (e.g. `assets/websites.webp`, 16:10 works best). Leave it empty for a text-only card. The "examples" line under the cards is `services.note`.

## Customize

- Colors and fonts: `theme` in `config.js`
- Headline (wrap words in `*asterisks*` for the gradient) and buttons: `hero`
- Email / Discord / GitHub: `contact` (clicking the email or Discord cards copies them)

## Deploy on GitHub Pages

Name the repo `<username>.github.io`, push to `main`, then enable Pages (Settings → Pages → Deploy from branch → `main` / root).

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.
