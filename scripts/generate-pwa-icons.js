const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const output = path.resolve(__dirname, '../dist/icons');

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, checksum]);
}

function insidePolygon(x, y, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function createIcon(size, maskable = false) {
  const pixels = Buffer.alloc(size * size * 4);
  const scale = size / 512;
  const outer = size * (maskable ? 0.31 : 0.36);
  const inner = size * (maskable ? 0.22 : 0.25);
  const aShape = [[154,306],[221,183],[289,183],[358,306],[300,306],[287,278],[221,278],[207,306]].map(([x,y]) => [x*scale,y*scale]);
  const aHole = [[241,234],[268,234],[254,206]].map(([x,y]) => [x*scale,y*scale]);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const index = (y * size + x) * 4;
      const t = (x + y) / (size * 2);
      let r = Math.round(7 + 9 * t);
      let g = Math.round(17 + 26 * t);
      let b = Math.round(31 + 35 * t);
      const distance = Math.hypot(x - size / 2, y - size / 2);

      if (distance < outer) { r += 4; g += 7; b += 9; }
      if (Math.abs(distance - outer) < Math.max(1.5, size / 180)) { r = 36; g = 68; b = 92; }
      if (Math.abs(distance - inner) < Math.max(1, size / 240)) { r = 49; g = 91; b = 112; }

      if (insidePolygon(x, y, aShape) && !insidePolygon(x, y, aHole)) {
        const gradient = x / size;
        r = Math.round(101 - 18 * gradient);
        g = Math.round(245 - 77 * gradient);
        b = Math.round(191 + 64 * gradient);
      }

      pixels[index] = Math.min(r, 255);
      pixels[index + 1] = Math.min(g, 255);
      pixels[index + 2] = Math.min(b, 255);
      pixels[index + 3] = 255;
    }
  }

  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0;
    pixels.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const signature = Buffer.from([137,80,78,71,13,10,26,10]);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    signature,
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, 'icon-192.png'), createIcon(192));
fs.writeFileSync(path.join(output, 'icon-512.png'), createIcon(512));
fs.writeFileSync(path.join(output, 'icon-maskable-512.png'), createIcon(512, true));
console.log('PWA icons generated.');
