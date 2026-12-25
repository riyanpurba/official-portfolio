import sharp from 'sharp';
import { readdirSync } from 'node:fs';

const bg = '#0B0D12';
await sharp('public/hero.png').resize({ width: 900 }).webp({ quality: 80 }).toFile('public/hero.webp');
await sharp('public/rynprb.png').resize(96, 96).webp({ quality: 85 }).toFile('public/logo.webp');

for (const [size, name] of [[180, 'apple-touch-icon'], [192, 'icon-192'], [512, 'icon-512']]) {
  await sharp('public/rynprb.png').resize(size, size).flatten({ background: bg }).png({ palette: true }).toFile(`public/${name}.png`);
}

const logo = await sharp('public/rynprb.png').resize(480, 480).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: bg } })
  .composite([{ input: logo }]).jpeg({ quality: 85 }).toFile('public/og.jpg');

for (const f of readdirSync('public/mockup').filter((n) => n.endsWith('_thumb.jpg'))) {
  await sharp(`public/mockup/${f}`).resize({ width: 900 }).webp({ quality: 78 }).toFile(`public/mockup/${f.replace('.jpg', '.webp')}`);
}