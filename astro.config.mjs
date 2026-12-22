import { defineConfig } from "astro/config";
import { writeFile } from "node:fs/promises";

const site = new URL("https://www.missiodeiss.com");
const sitemap = {
  name: "missio-sitemap",
  hooks: {
    "astro:build:done": async ({ pages, dir }) => {
      const urls = pages
        .map(({ pathname }) => new URL(pathname, site))
        .filter((url) => url.pathname.replace(/\/$/, "") !== "/news")
        .map((url) => `<url><loc>${url.href.replace(/&/g, "&amp;")}</loc></url>`)
        .sort();
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        "</urlset>",
      ].join("");

      await writeFile(new URL("sitemap.xml", dir), xml, "utf8");
    },
  },
};

export default defineConfig({
  output: "static",
  site: site.href,
  integrations: [sitemap],
});
