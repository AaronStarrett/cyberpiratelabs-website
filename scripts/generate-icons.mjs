import { readFileSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const source = 'public/brand/cpl-logo.png';
const originalLogo = readFileSync(source);
await mkdir('public/icons', { recursive: true });
for (const size of [32, 48, 180, 192, 512]) {
  await sharp(originalLogo).resize(size, size, { fit: 'fill' }).png().toFile(`public/icons/icon-${size}.png`);
}

// This small web asset derives from the approved artwork without altering its design.
await sharp(originalLogo).resize(160, 160).webp({ lossless: true, effort: 6 }).toFile('public/brand/cpl-logo-160.webp');
// The three social previews use CPL's original logo and pirate illustrations.
const logo = await sharp(originalLogo).resize(100, 100).png().toBuffer();
const cards = [
  { file: 'og.png', title: ['AI and automation', 'consulting'], subtitle: ['Practical help with the work', 'your team does every day.'], art: 'chat' },
  { file: 'og-intro-call.png', title: ['Book a free', 'intro call'], subtitle: ['Talk through one workflow', 'or a skill you want to learn.'], art: 'voice' },
  { file: 'og-ai-education.png', title: ['AI Education'], subtitle: ['Individual coaching, group classes', 'and private company workshops.'], art: 'chat' },
];

for (const card of cards) {
  const artwork = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#062d48"/>
    <path d="M788 0H1200V630H720Q830 470 795 315Q760 150 788 0Z" fill="#0e4859"/>
    <circle cx="963" cy="336" r="212" fill="none" stroke="#398477" stroke-width="2"/>
    <circle cx="963" cy="336" r="180" fill="#bde8d9"/>
    <rect x="50" y="39" width="102" height="101" rx="9" fill="#eff8ee"/>
    <g font-family="Arial,sans-serif">
      <text x="175" y="102" font-size="33" font-weight="600" fill="#edfbf3">Cyber Pirate Labs</text>
      ${card.title.map((line, index) => `<text x="61" y="${267 + index * 79}" font-size="73" font-weight="700" fill="${index ? '#97ead5' : '#f5fcf6'}">${line}</text>`).join('')}
      ${card.subtitle.map((line, index) => `<text x="65" y="${card.title.length === 1 ? 370 + index * 44 : 430 + index * 44}" font-size="31" fill="#cee8e4">${line}</text>`).join('')}
      <text x="65" y="570" font-size="23" fill="#a4decf">cyberpiratelabs.com</text>
    </g>
  </svg>`);
  const pirate = await sharp(`public/illustrations/cpl-pirate-agent-${card.art}@2x.webp`)
    .resize(390, 390, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp(artwork).composite([
    { input: logo, left: 51, top: 39 },
    { input: pirate, left: 768, top: 138 },
  ]).png().toFile(`public/${card.file}`);
}
