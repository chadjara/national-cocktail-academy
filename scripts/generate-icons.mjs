/**
 * Makes every version of the logo from its one source, src/design-system/logo.json:
 * the iOS app icons, the launch screen, and the favicon files for the website.
 *   node scripts/generate-icons.mjs
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";

import { chromium } from "@playwright/test";

/** @type {{ viewBox: number; tilt: number; center: number[]; parts: { color: string; d: string }[] }} */
const logo = JSON.parse(await readFile("src/design-system/logo.json", "utf8"));

const OXBLOOD = "#74202e";
const CREAM = "#f5f1e9";
const BRASS = "#c79a4b";
const ASSETS = "ios/App/App/Assets.xcassets";
const SITE = "store/website-icons";

/**
 * @param {{ background?: string; radius?: number; scale?: number; body?: string; brass?: string }} [options]
 */
function svg({ background, radius = 0, scale = 1, body = CREAM, brass = BRASS } = {}) {
  const size = logo.viewBox;
  const half = size / 2;
  const [cx, cy] = logo.center;
  const parts = logo.parts
    .map((part) => `<path d="${part.d}" fill="${part.color === "brass" ? brass : body}"/>`)
    .join("");
  const tile = background
    ? `<rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${tile}<g transform="translate(${half} ${half}) scale(${scale}) translate(${-half} ${-half}) rotate(${logo.tilt} ${cx} ${cy})">${parts}</g></svg>\n`;
}

const icon = svg({ background: OXBLOOD });
// A favicon is tiny, so the shaker fills more of its tile.
const favicon = svg({ background: OXBLOOD, radius: 104, scale: 1.08 });

const browser = await chromium.launch();

/**
 * @param {string} art
 * @param {number} size
 * @param {{ background?: string; scale?: number }} [options]
 */
async function png(art, size, { background, scale = 1 } = {}) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  const side = Math.round(size * scale);
  await page.setContent(
    `<style>html,body{margin:0;height:100%;background:${background ?? "transparent"};display:grid;place-items:center}svg{display:block;width:${side}px;height:${side}px}</style>${art}`,
  );
  const image = await page.screenshot({ omitBackground: background === undefined });
  await page.close();
  return image;
}

/**
 * An .ico file holding one PNG per size.
 * @param {{ size: number; image: Buffer }[]} images
 */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, image }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(image.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += image.length;
  });
  return Buffer.concat([header, ...images.map(({ image }) => image)]);
}

try {
  await mkdir(SITE, { recursive: true });

  // iOS: the App Store icon must be opaque. iOS supplies the dark icon's background.
  const icons = `${ASSETS}/AppIcon.appiconset`;
  await writeFile(`${icons}/AppIcon-512@2x.png`, await png(icon, 1024, { background: OXBLOOD }));
  await writeFile(`${icons}/AppIcon-dark.png`, await png(svg(), 1024));
  await writeFile(
    `${icons}/AppIcon-tinted.png`,
    await png(svg({ body: "#f2f2f2", brass: "#9a9a9a" }), 1024, { background: "#000000" }),
  );
  const image = { idiom: "universal", platform: "ios", size: "1024x1024" };
  /** @param {string} value */
  const appearance = (value) => ({ appearances: [{ appearance: "luminosity", value }] });
  await writeFile(
    `${icons}/Contents.json`,
    `${JSON.stringify(
      {
        images: [
          { filename: "AppIcon-512@2x.png", ...image },
          { ...appearance("dark"), filename: "AppIcon-dark.png", ...image },
          { ...appearance("tinted"), filename: "AppIcon-tinted.png", ...image },
        ],
        info: { author: "xcode", version: 1 },
      },
      null,
      2,
    )}\n`,
  );

  // The launch screen, the same in light and dark: LaunchMoment takes over from
  // it, so its shaker must keep this size (18% of the longer side) and color.
  const launch = await png(svg(), 2732, { background: OXBLOOD, scale: 0.18 });
  for (const scale of ["1x", "2x", "3x"]) {
    for (const dark of ["", "-dark"]) {
      await writeFile(
        `${ASSETS}/Splash.imageset/Default@${scale}~universal~anyany${dark}.png`,
        launch,
      );
    }
  }

  // The website: files to upload to cjaratech.com. Its README has the HTML.
  await writeFile(`${SITE}/favicon.svg`, favicon);
  const small = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, image: await png(favicon, size) })),
  );
  await writeFile(`${SITE}/favicon.ico`, ico(small));
  await writeFile(`${SITE}/favicon-96.png`, await png(favicon, 96));
  await writeFile(`${SITE}/apple-touch-icon.png`, await png(icon, 180, { background: OXBLOOD }));
  await writeFile(`${SITE}/icon-192.png`, await png(icon, 192, { background: OXBLOOD }));
  await writeFile(`${SITE}/icon-512.png`, await png(icon, 512, { background: OXBLOOD }));
} finally {
  await browser.close();
}
console.log("Made the app icons, the launch screen and the website icons.");
