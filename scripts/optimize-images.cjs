// Regenerates src/assets/images/*.webp (480 / 800 / full width), src/assets/images/index.js
// (imports, sizes and blur placeholders) and the icons in public/icons.
// Usage: npm i -D sharp && node scripts/optimize-images.cjs
// To add or replace a photo: put the original in reference/images/original/ and edit SOURCES.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'reference/images/original');
const outDir = path.join(root, 'src/assets/images');
const iconDir = path.join(root, 'public/icons');

const SOURCES = {
  hero: '820a4b33098592da87ace84f511b1bfc_generated_4ca36841.png',
  writing: '6e4a5891a06357a3f6e342a094a42801_generated_0eb85128.png',
  meal: '336901bb2d898edce5ffbb5e1df13a67_generated_d81b5c69.png',
  quran: '1622e4f1700a14f309b7e6c9126c4057_generated_3e1d2cb4.png',
  football: 'b8d4b70385d247dbeee48543a8c32a94_generated_7f5c508d.png',
  hands: '0e754dfdc3373a97c56f439a70dcbcda_generated_7d9ed6c4.png',
  dorm: '58aa8dc42b36e03ef007274c507300af_generated_c513551c.png',
  shoes: 'afef09ba32462df4f931c4b14eca8192_generated_d448b1f1.png',
};
const LOGO = '92b356e6242fcdcd9859d522621e86a4_logo.png';

(async () => {
  const imports = [];
  const entries = [];
  for (const [name, file] of Object.entries(SOURCES)) {
    const input = path.join(srcDir, file);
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

  await sharp(path.join(srcDir, LOGO)).resize(180, 180).png().toFile(path.join(iconDir, 'apple-touch-icon.png'));
  await sharp(path.join(srcDir, LOGO)).resize(32, 32).png().toFile(path.join(iconDir, 'favicon-32.png'));
  await sharp(path.join(srcDir, SOURCES.hero)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile(path.join(iconDir, 'og-image.jpg'));
  console.log('Images regenerated.');
})();
