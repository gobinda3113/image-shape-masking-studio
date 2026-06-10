import sharp from 'sharp';
import { writeFileSync, readFileSync } from 'fs';
import { join } from 'path';

const PUBLIC = join(import.meta.dirname, '..', 'public');
const SVG = readFileSync(join(PUBLIC, 'favicon.svg'));

async function generate() {
  const sizes = [
    { name: 'favicon-192x192.png', size: 192 },
    { name: 'favicon-96x96.png', size: 96 },
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'apple-touch-icon.png', size: 180 },
  ];

  for (const { name, size } of sizes) {
    await sharp(SVG)
      .resize(size, size)
      .png()
      .toFile(join(PUBLIC, name));
    console.log(`  ✓ ${name} (${size}x${size})`);
  }

  // Generate multi-resolution ICO: 16, 32, 48
  const buf48 = await sharp(SVG).resize(48, 48).png().toBuffer();
  const buf32 = await sharp(SVG).resize(32, 32).png().toBuffer();
  const buf16 = await sharp(SVG).resize(16, 16).png().toBuffer();

  // Write ICO manually (simple format)
  const ico = encodeIco([
    { data: buf16, w: 16, h: 16 },
    { data: buf32, w: 32, h: 32 },
    { data: buf48, w: 48, h: 48 },
  ]);
  writeFileSync(join(PUBLIC, 'favicon.ico'), ico);
  console.log('  ✓ favicon.ico (16, 32, 48)');
}

function encodeIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);     // reserved
  header.writeUInt16LE(1, 2);     // ICO type
  header.writeUInt16LE(entries.length, 4);

  const dirs = [];
  const offsets = [];
  let offset = 6 + entries.length * 16;

  for (const e of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(e.w >= 256 ? 0 : e.w, 0);
    dir.writeUInt8(e.h >= 256 ? 0 : e.h, 1);
    dir.writeUInt8(0, 2); // colors
    dir.writeUInt8(0, 3); // reserved
    dir.writeUInt16LE(1, 4); // color planes
    dir.writeUInt16LE(32, 6); // bits per pixel
    dir.writeUInt32LE(e.data.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirs.push(dir);
    offsets.push(offset);
    offset += e.data.length;
  }

  return Buffer.concat([header, ...dirs, ...entries.map(e => e.data)]);
}

generate().catch(console.error);
