import fs from "node:fs/promises";
import crypto from "node:crypto";
import path from "node:path";
import sharp from "sharp";
const data = JSON.parse(await fs.readFile("data/portfolio.json", "utf8"));
const urls = [
  ...new Set(
    [
      data.hero.portrait,
      data.hero.logos,
      ...data.projects.map((p) => p.image),
      ...data.about.images,
      ...data.tech.groups.flatMap((g) => g.items.map((t) => t.icon)),
    ]
      .flat()
      .filter(Boolean),
  ),
];
await fs.mkdir("public/images/portfolio", { recursive: true });
const manifest = {};
for (let start = 0; start < urls.length; start += 5) {
  await Promise.all(
    urls.slice(start, start + 5).map(async (url) => {
      const ext = path.extname(new URL(url).pathname);
      const name =
        crypto.createHash("sha256").update(url).digest("hex").slice(0, 12) +
        ext;
      const file = "public/images/portfolio/" + name;
      try {
        await fs.access(file);
        manifest[url] = "/images/portfolio/" + name;
        return;
      } catch {}
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`${response.status}: ${url}`);
      await fs.writeFile(file, Buffer.from(await response.arrayBuffer()));
      manifest[url] = "/images/portfolio/" + name;
    }),
  );
}
for (const project of data.projects) {
  const source = manifest[project.image];
  const name = path.basename(source, ".webp") + "-preview.webp";
  await sharp("public" + source)
    .resize(1400, 1050, { fit: "cover", position: "top" })
    .webp({ quality: 88 })
    .toFile("public/images/portfolio/" + name);
  manifest[project.image + "#preview"] = "/images/portfolio/" + name;
}
await fs.writeFile(
  "data/assets.json",
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(
  `Saved ${urls.length} source assets and ${data.projects.length} project previews.`,
);
