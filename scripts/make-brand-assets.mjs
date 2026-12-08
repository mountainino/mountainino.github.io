// Generates the committed brand derivatives from src/assets/logo.png.
// Run with `npm run brand` whenever the logo changes.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const path = (p) => fileURLToPath(new URL(p, root));

const INK = { r: 0, g: 0, b: 0, alpha: 1 };
const PAPER = { r: 255, g: 255, b: 255, alpha: 1 };
const SUMMIT = '#FFCC00';

const logo = sharp(path('src/assets/logo.png'));
const trimmed = await logo.clone().trim().png().toBuffer();

/** The logo with black recoloured white, for use on dark surfaces. */
async function onDark(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const isInk = data[i] < 80 && data[i + 1] < 80 && data[i + 2] < 80;
    if (isInk) data[i] = data[i + 1] = data[i + 2] = 255;
  }
  return sharp(data, { raw: info }).png().toBuffer();
}

/** Logo centred on a square tile with padding. */
async function tile(size, background, pad) {
  const inner = await sharp(trimmed)
    .resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: inner, gravity: 'centre' }])
    .png();
}

await sharp(await onDark(trimmed)).toFile(path('src/assets/logo-on-dark.png'));
await (await tile(512, PAPER, 40)).toFile(path('public/favicon.png'));
await (await tile(180, PAPER, 16)).toFile(path('public/apple-touch-icon.png'));

// Open Graph card: white field with the logo, black band carrying the name and tagline.
const W = 1200, H = 630, BAND = 190;
const ogLogo = await sharp(trimmed)
  .resize(W - 360, H - BAND - 80, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer();
const band = Buffer.from(`
<svg width="${W}" height="${BAND}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#000"/>
  <text x="60" y="95" font-family="Barlow, Arial, Helvetica, sans-serif" font-weight="800" font-size="64" fill="#fff" letter-spacing="4">MOUNTAIN INNOVATION</text>
  <text x="60" y="150" font-family="Barlow, Arial, Helvetica, sans-serif" font-weight="600" font-size="38" fill="${SUMMIT}">build on solid ground</text>
</svg>`);
await sharp({ create: { width: W, height: H, channels: 4, background: PAPER } })
  .composite([
    { input: ogLogo, top: 40, left: Math.round((W - (await sharp(ogLogo).metadata()).width) / 2) },
    { input: band, top: H - BAND, left: 0 },
  ])
  .png()
  .toFile(path('public/og.png'));

console.log('brand assets written: src/assets/logo-on-dark.png, public/{favicon,apple-touch-icon,og}.png');
