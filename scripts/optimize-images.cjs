// Regenerates src/assets/images/*.webp (480 / 800 / full width), src/assets/images/index.js
// (imports, sizes and blur placeholders) and the icons in public/icons.
// Usage: npm i -D sharp && node scripts/optimize-images.cjs
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src/assets/new_images');
const outDir = path.join(root, 'src/assets/images');
const iconDir = path.join(root, 'public/icons');
const logoPath = path.join(root, 'reference/images/original/92b356e6242fcdcd9859d522621e86a4_logo.png');

// Real client photos from src/assets/new_images (replace AI placeholders).
const SOURCES = {
  hero: 'WhatsApp Image 2026-12-08 at 3.57.17 AM (4).jpeg',
  writing: 'WhatsApp Image 2026-12-08 at 3.57.20 AM.jpeg',
  meal: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (44).jpeg',
  quran: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (40).jpeg',
  football: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (52).jpeg',
  hands: 'WhatsApp Image 2026-12-08 at 3.57.20 AM (2).jpeg',
  dorm: 'WhatsApp Image 2026-12-08 at 3.57.27 AM.jpeg',
  shoes: 'WhatsApp Image 2026-12-08 at 3.57.15 AM.jpeg',
  class1: 'WhatsApp Image 2026-12-08 at 3.57.17 AM (8).jpeg',
  class2: 'WhatsApp Image 2026-12-08 at 3.57.20 AM (8).jpeg',
  class3: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (36).jpeg',
  class4: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (10).jpeg',
  class5: 'WhatsApp Image 2026-12-08 at 3.57.15 AM (1).jpeg',
  class6: 'WhatsApp Image 2026-12-08 at 3.57.17 AM.jpeg',
  // Living / boarding arrangements (trunks, bedding cues)
  living: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (42).jpeg',
  // Quran floor class for Meet Our Children
  quranClass: 'WhatsApp Image 2026-12-08 at 3.57.27 AM (24).jpeg',
  // Stills pulled from client videos (ffmpeg extracts in new_images/)
  reside: 'home-exterior-source.jpg',
  eyecheck: 'eye-check-source.jpg',
  // Third-floor build — exterior of the madrasa with upper floor under construction
  construction: 'third-floor-building.png',
  // Third-floor work site — lumber / pillars on the deck
  buildSite: 'construction-source.jpg',
  // Students & teachers celebrating Bangladesh Independence Day
  independence: 'independence-day-1.jpg',
};

(async () => {
  const imports = [];
  const entries = [];
  for (const [name, file] of Object.entries(SOURCES)) {
    const input = path.join(srcDir, file);
    if (!fs.existsSync(input)) throw new Error(`Missing source: ${file}`);
    const { width, height } = await sharp(input).metadata();
    const widths = [480, 800, width].filter((w, i, a) => w <= width && a.indexOf(w) === i);
    for (const w of widths) {
      await sharp(input).resize(w).webp({ quality: 80 }).toFile(path.join(outDir, `${name}-${w}.webp`));
      imports.push(`import ${name}${w} from './${name}-${w}.webp';`);
    }
    const ph = await sharp(input).resize(24).webp({ quality: 40 }).toBuffer();
    entries.push(
      `  ${name}: {\n    width: ${width},\n    height: ${height},\n    srcSet: [${widths.map((w) => `[${name}${w}, ${w}]`).join(', ')}],\n    placeholder:\n      'data:image/webp;base64,${ph.toString('base64')}',\n  },`,
    );
  }
  const header = [
    '// Real image files, imported normally so Vite fingerprints and optimizes them.',
    '// Each entry: responsive widths, intrinsic size and a tiny blurred placeholder.',
    '// Regenerate with scripts/optimize-images.cjs.',
    '',
  ];
  fs.writeFileSync(
    path.join(outDir, 'index.js'),
    [...header, ...imports, '', 'export const images = {', ...entries, '};', ''].join('\n'),
  );

  if (fs.existsSync(logoPath)) {
    await sharp(logoPath).resize(180, 180).png().toFile(path.join(iconDir, 'apple-touch-icon.png'));
    await sharp(logoPath).resize(32, 32).png().toFile(path.join(iconDir, 'favicon-32.png'));
  }
  await sharp(path.join(srcDir, SOURCES.hero)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile(path.join(iconDir, 'og-image.jpg'));
  console.log('Images regenerated from new_images.');
})();
