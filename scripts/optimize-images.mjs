import sharp from 'sharp'

for (const [name, width] of [['hero-cardholder', 985], ['global-network', 448], ['brand-logo', 520]]) {
  await sharp(`src/assets/figma/${name}.png`).resize({ width, withoutEnlargement: true }).webp({ quality: 82, effort: 6 }).toFile(`src/assets/figma/${name}.webp`)
}
console.log('Optimized website images; original assets preserved.')
