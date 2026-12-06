const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const images = [
  "hero-it.jpg",
  "it-hardware.jpg",
  "cctv.jpg",
  "access-fire-system.jpg",
  "control-room.jpg"
];

(async () => {
  let totalBefore = 0;
  let totalAfter = 0;

  for (const filename of images) {
    const input = path.resolve(filename);
    const output = path.resolve(path.basename(filename, path.extname(filename)) + ".webp");
    const metadata = await sharp(input).metadata();
    const before = (await fs.stat(input)).size;

    await sharp(input)
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(output);

    const after = (await fs.stat(output)).size;
    totalBefore += before;
    totalAfter += after;
    console.log(
      `${filename}: ${metadata.width}x${metadata.height}, ${before} -> ${after} bytes (${Math.round((1 - after / before) * 100)}% smaller)`
    );
  }

  console.log(
    `Total: ${totalBefore} -> ${totalAfter} bytes (${Math.round((1 - totalAfter / totalBefore) * 100)}% smaller)`
  );
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
