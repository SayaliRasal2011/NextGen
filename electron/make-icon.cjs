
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
    throw new Error('Logo not found: public/logo.png');
  }

  fs.mkdirSync(outputDir, { recursive: true });

  await sharp(logoPath)
    .resize(256, 256, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 0 }
    })
    .png()
    .toFile(pngPath);

  const ico = await pngToIco(pngPath);
  fs.writeFileSync(icoPath, ico);

  console.log('NextGen logo converted successfully!');
}

createIcon().catch(error => {
  console.error('Icon generation failed:', error);
  process.exit(1);
});
