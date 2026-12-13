import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const manifest = JSON.parse(readFileSync('public/brand/provenance.json', 'utf8'));
const fonts = JSON.parse(readFileSync('licenses/fonts/provenance.json', 'utf8'));
for (const { file, sha256 } of fonts) {
  const data = readFileSync(`src/styles/fonts/${file}`);
  if (createHash('sha256').update(data).digest('hex') !== sha256) {
    throw new Error(`Font differs from licensed provenance: ${file}`);
  }
}
for (const { file, sha256 } of manifest.derivatives) {
  const data = readFileSync(`public/brand/${file}`);
  if (createHash('sha256').update(data).digest('hex') !== sha256) {
    throw new Error(`Asset differs from reviewed provenance: ${file}`);
  }
}
const media = JSON.parse(readFileSync('public/media/provenance.json', 'utf8'));
for (const { file, sha256 } of media.derivatives) {
  if (
    createHash('sha256')
      .update(readFileSync(`public/media/${file}`))
      .digest('hex') !== sha256
  )
    throw new Error(`Media differs from approved local provenance: ${file}`);
}
for (const file of readdirSync('public/brand').filter((file) => file.endsWith('.svg'))) {
  const svg = readFileSync(`public/brand/${file}`, 'utf8');
  if (
    /<(?:script|foreignObject|image|use|style|a)\b|\bon\w+\s*=|\b(?:href|src)\s*=|url\(|<!DOCTYPE|<!ENTITY/i.test(
      svg,
    )
  ) {
    throw new Error(`Unsafe or unreviewed SVG constructs: ${file}`);
  }
  if (!svg.includes('viewBox=')) throw new Error(`Missing original proportions: ${file}`);
}
console.log('Reviewed brand/font hashes and SVG safety checks passed.');
