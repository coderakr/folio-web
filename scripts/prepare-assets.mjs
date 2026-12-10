// Read-only access to the Android project. All generated assets belong to folio-web.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = path.join(root, "../folio");
const out = path.join(root, "public");
await fs.mkdir(path.join(out, "screenshots"), { recursive: true });
for (const name of await fs.readdir(path.join(app, "screenshots"))) {
  if (!name.endsWith(".png")) continue;
  await sharp(path.join(app, "screenshots", name))
    .resize(648)
    .webp({ quality: 86 })
    .toFile(path.join(out, "screenshots", name.replace(".png", ".webp")));
}
// Preserve the actual adaptive icon's path and colors, rather than the legacy mipmap.
const foreground = await fs.readFile(
  path.join(app, "app/src/main/res/drawable/ic_launcher_foreground.xml"),
  "utf8",
);
const background = await fs.readFile(
  path.join(app, "app/src/main/res/drawable/ic_launcher_background.xml"),
  "utf8",
);
const attr = (xml, name) =>
  xml.match(new RegExp(`android:${name}="([^"]+)"`))?.[1];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="216" height="216" viewBox="0 0 108 108"><rect width="108" height="108" rx="25" fill="${attr(background, "fillColor")}"/><path d="${attr(foreground, "pathData")}" fill="none" stroke="${attr(foreground, "strokeColor")}" stroke-width="${attr(foreground, "strokeWidth")}" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
await fs.writeFile(path.join(out, "icon.svg"), svg);
await sharp(Buffer.from(svg)).png().toFile(path.join(out, "icon.png"));
