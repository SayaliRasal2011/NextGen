
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico');

async function createIcon() {
  const logoPath = path.join(__dirname, '../public/logo.png');
  const outputDir = path.join(__dirname, '../build');
  const pngPath = path.join(outputDir, 'icon.png');
  const icoPath = path.join(outputDir, 'icon.ico');

  if (!fs.existsSync(logoPath)) {
    throw new Error('New logo not found: ' + logoPath);
  }

  fs.mkdirSync(outputDir, { recursive: true });

  // Generate a fresh Windows icon from public/logo.png
  await sharp(logoPath)
    .rotate()
    .resize(256, 256, {
      fit: 'contain',
      background: {
        r: 255,
        g: 255,
        b: 255,
        alpha: 0
      }
    })
    .png()
    .toFile(pngPath);

  const ico = await pngToIco(pngPath);

  fs.writeFileSync(icoPath, ico);

  console.log('New application icon created successfully!');
  console.log('Source:', logoPath);
  console.log('ICO:', icoPath);
}

createIcon().catch(error => {
  console.error('Icon generation failed:', error);
  process.exit(1);
});
