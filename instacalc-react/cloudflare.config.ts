import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "instacalc",
    compatibilityDate: "2026-12-03",
    // Once instacalc.in is active on Cloudflare DNS, you can uncomment `domains`
    // and `workersDev: false` below (or configure Custom Domains in the Dashboard).
    // domains: ["instacalc.in"],
    // workersDev: false,
    assets: {
      // Keep explicit .html URLs (e.g. /emicalculator.html) returning 200 OK
      // without redirects so sitemaps, hreflang, and canonicals match GitHub Pages.
      // Folder index routes (/, /us/, /ja/, /ko/, /ru/, /es/, /ar/) are mapped
      // via public/_redirects.
      htmlHandling: "none",
      notFoundHandling: "404-page",
    },
  },
});
