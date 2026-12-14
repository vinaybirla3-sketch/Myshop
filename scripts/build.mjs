import { cp, copyFile, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const publicDir = join(projectRoot, "public");

await rm(publicDir, { recursive: true, force: true });
await mkdir(join(publicDir, "assets", "product-photos"), { recursive: true });

for (const file of ["index.html", "app.js", "styles.css"]) {
  await copyFile(join(projectRoot, file), join(publicDir, file));
}

await copyFile(
  join(projectRoot, "assets", "hero-farmland.jpg"),
  join(publicDir, "assets", "hero-farmland.jpg")
);
await cp(
  join(projectRoot, "assets", "product-photos"),
  join(publicDir, "assets", "product-photos"),
  { recursive: true }
);
