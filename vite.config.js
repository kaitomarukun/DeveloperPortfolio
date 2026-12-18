import { defineConfig } from "vite";

// Clean URLs: "/projects" is served from projects.html, so no ".html" shows in the address bar.
const cleanUrls = () => {
  const rewrite = (req, _res, next) => {
    const [path, query = ""] = (req.url || "").split("?");
    if (path === "/projects" || path === "/projects/") req.url = "/projects.html" + (query ? "?" + query : "");
    else if (path === "/index.html" || path === "/projects.html") req.url = path; // direct hits still work
    next();
  };
  return {
    name: "clean-urls",
    configureServer(s) { s.middlewares.use(rewrite); },
    configurePreviewServer(s) { s.middlewares.use(rewrite); },
  };
};

export default defineConfig({
  plugins: [cleanUrls()],
});
