import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as esbuild from "esbuild";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const site = "https://analogbusiness.kz";

function escapeAttr(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function applyMeta(html: string, meta: { title: string; description: string; url: string; type: string }): string {
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  const url = escapeAttr(meta.url);
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, `$1${escapeAttr(meta.type)}$2`);
}

function editorialShells(): Plugin {
  return {
    name: "editorial-shells",
    apply: "build",
    async closeBundle() {
      const outfile = path.join(rootDir, "node_modules/.cache/analog-articles.mjs");
      fs.mkdirSync(path.dirname(outfile), { recursive: true });
      await esbuild.build({
        absWorkingDir: rootDir,
        entryPoints: [path.join(rootDir, "src/data/articles.ts")],
        bundle: true,
        format: "esm",
        platform: "neutral",
        outfile,
      });
      const mod = (await import(pathToFileURL(outfile).href)) as {
        articles: Array<{ slug: string; title: string; dek: string; date: string }>;
      };
      const dist = path.join(rootDir, "dist");
      const shell = fs.readFileSync(path.join(dist, "index.html"), "utf8");

      for (const article of mod.articles) {
        const url = `${site}/article/${article.slug}`;
        const html = applyMeta(shell, {
          title: `${article.title} — Аналоговый бизнес`,
          description: article.dek,
          url,
          type: "article",
        });
        const dir = path.join(dist, "article", article.slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }

      const about = applyMeta(shell, {
        title: "О редакции — Аналоговый бизнес",
        description:
          "Сатирическое издание. Пародия на деловую прессу. Все персонажи, стартапы и мокрые печати вымышлены.",
        url: `${site}/redakciya`,
        type: "website",
      });
      const aboutDir = path.join(dist, "redakciya");
      fs.mkdirSync(aboutDir, { recursive: true });
      fs.writeFileSync(path.join(aboutDir, "index.html"), about);

      const urls = ["/", "/redakciya", ...mod.articles.map((article) => `/article/${article.slug}`)];
      const body = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((url) => `  <url><loc>${site}${url}</loc></url>`),
        "</urlset>",
        "",
      ].join("\n");
      fs.writeFileSync(path.join(dist, "sitemap.xml"), body);
    },
  };
}

export default defineConfig({
  plugins: [react(), editorialShells()],
});
