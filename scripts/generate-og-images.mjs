// Chuyển ảnh SVG của từng bài viết (public/article-images/<slug>.svg)
// sang PNG 1200x630 tại public/og/blog/<slug>.png để Facebook/Google
// hiển thị được ảnh chia sẻ. Chạy: node scripts/generate-og-images.mjs
import { mkdir, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const jobs = [
  { srcDir: path.join(root, 'public', 'article-images'), outDir: path.join(root, 'public', 'og', 'blog') },
  { srcDir: path.join(root, 'public', 'images', 'services'), outDir: path.join(root, 'public', 'og', 'services') },
];

let total = 0;
let done = 0;
const failed = [];
for (const { srcDir, outDir } of jobs) {
await mkdir(outDir, { recursive: true });
const files = (await readdir(srcDir)).filter((file) => file.endsWith('.svg'));
total += files.length;
for (const file of files) {
  const slug = file.replace(/\.svg$/, '');
  try {
    const svg = await readFile(path.join(srcDir, file));
    await sharp(svg, { density: 200 })
      .resize(1200, 630, { fit: 'cover', position: 'centre' })
      .png({ compressionLevel: 9 })
      .toFile(path.join(outDir, `${slug}.png`));
    done += 1;
  } catch (error) {
    failed.push(`${file}: ${error.message}`);
  }
}
}
console.log(`OG PNG: ${done}/${total} ảnh`);
if (failed.length) {
  console.error('Lỗi:\n' + failed.join('\n'));
  process.exitCode = 1;
}
