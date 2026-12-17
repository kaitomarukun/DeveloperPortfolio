# Developer Portfolio

A static, no-build portfolio for GitHub Pages. All content and styling options live in [config.js](config.js).

## Add a new project

Open `config.js`, copy a block inside `work.projects`, paste it at the top (newest first) and edit it:

```js
{
  title: "My New Thing",
  status: "live",            // live | wip | soon | archived
  year: "2026",
  description: "What it does.",
  tech: ["React", "Vercel"],
  image: "assets/my-new-thing.png",   // optional; otherwise a cover is generated from `color`
  color: "#7c5cff",
  link: "https://my-new-thing.vercel.app",
  linkLabel: "Visit site",   // optional
  repo: "https://github.com/you/my-new-thing"  // optional
}
```

Put screenshots in an `assets/` folder (16:10 works best).

## Customize

- Colors, fonts, cursor, grain: `theme` in `config.js`
- Headline (wrap words in `*asterisks*` for the gradient), buttons, status pill: `hero`
- Turn a section off with `enabled: false` (about, services, work, contact)
- Email / Discord / extra links: `contact` (clicking the email or Discord cards copies them)

## Deploy on GitHub Pages

Name the repo `<username>.github.io`, push to `main`, then enable Pages (Settings → Pages → Deploy from branch → `main` / root).

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.
