import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/**
 * Mini-intégration post-build qui produit 2 fichiers utilitaires :
 *
 *  1. /sitemap.xml — copie de sitemap-0.xml (URL canonique plus courte
 *     que /sitemap-index.xml).
 *
 *  2. /links.csv — liste plate des URLs du site, une par ligne. Permet
 *     de pull les liens automatiquement dans Google Sheets via
 *     =IMPORTDATA("https://entreprises-pro.fr/links.csv"). Auto-update
 *     après chaque déploiement (le cache Google IMPORTDATA est de ~1 h).
 */
const buildExtras = () => ({
  name: "build-extras",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const sitemap0 = fileURLToPath(new URL("sitemap-0.xml", dir));
      const sitemapAlias = fileURLToPath(new URL("sitemap.xml", dir));
      const linksCsv = fileURLToPath(new URL("links.csv", dir));

      try {
        await copyFile(sitemap0, sitemapAlias);
        console.log("[build-extras] sitemap-0.xml → sitemap.xml copié");
      } catch (err) {
        console.warn("[build-extras] échec copie sitemap:", err);
      }

      /* Extrait toutes les <loc>…</loc> du sitemap et les écrit en CSV
         (une URL par ligne, format compatible IMPORTDATA / IMPORTRANGE). */
      try {
        const xml = await readFile(sitemap0, "utf8");
        const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
          .map((m) => m[1])
          .sort();
        await writeFile(linksCsv, urls.join("\n") + "\n", "utf8");
        console.log(
          `[build-extras] links.csv généré (${urls.length} URLs)`,
        );
      } catch (err) {
        console.warn("[build-extras] échec génération links.csv:", err);
      }
    },
  },
});

/**
 * Build mono-site : tout vit sous entreprises-pro.fr en pages liées
 * (annuaire). Plus de sous-domaines par ville.
 */
export default defineConfig({
  site: "https://entreprises-pro.fr",
  output: "static",
  /**
   * Sitemap auto-généré depuis les routes statiques du build.
   * Produit /dist/sitemap-index.xml + /dist/sitemap-0.xml.
   * Astro réutilise le `site` ci-dessus pour construire les URLs absolues.
   *
   * Priorités/fréquences appliquées en post-traitement via la callback
   * `serialize` pour donner du poids aux pages stratégiques :
   *   - home (/)                   : priority 1.0, weekly
   *   - /metiers/[trade]/[city]/   : priority 0.9, monthly (pages SEO clés)
   *   - /villes/[city]/            : priority 0.8, monthly
   *   - /metiers/[trade]/          : priority 0.7, monthly
   *   - /inscription, /devis       : priority 0.7, monthly
   *   - mentions, confidentialité  : priority 0.3, yearly
   */
  integrations: [
    sitemap({
      /* Filtre les URLs qu'on ne veut pas voir indexer (404 par ex). */
      filter: (page) => !page.includes("/404"),
      /* Priorité/fréquence par type de page. La sitemap intègre ces
         signaux pour Google ; ils restent indicatifs mais utiles pour
         hiérarchiser les pages SEO clés. */
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === "/") {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (/^\/metiers\/[^/]+\/[^/]+\/?$/.test(path)) {
          item.priority = 0.9;
          item.changefreq = "monthly";
        } else if (/^\/villes\/[^/]+\/?$/.test(path)) {
          item.priority = 0.8;
          item.changefreq = "monthly";
        } else if (/^\/metiers\/[^/]+\/?$/.test(path)) {
          item.priority = 0.7;
          item.changefreq = "monthly";
        } else if (path === "/inscription/" || path === "/devis/") {
          item.priority = 0.7;
          item.changefreq = "monthly";
        } else if (
          path === "/mentions-legales/" ||
          path === "/politique-de-confidentialite/"
        ) {
          item.priority = 0.3;
          item.changefreq = "yearly";
        } else {
          item.priority = 0.5;
          item.changefreq = "monthly";
        }
        return item;
      },
    }),
    buildExtras(),
  ],
  build: {
    /**
     * Inline TOUS les CSS dans le HTML pour supprimer les requêtes
     * blocking-render. Trade-off : HTML un peu plus gros, mais le total
     * gzip reste très en dessous du coût d'un round-trip CSS séparé.
     */
    inlineStylesheets: "always",
  },
  compressHTML: true,
  /**
   * Zéro JS côté client → meilleur PageSpeed. La nav interne se fait
   * via liens classiques, pas besoin du runtime prefetch d'Astro.
   */
  prefetch: false,
});
