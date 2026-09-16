import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = 'C:\\Users\\sumit\\.gemini\\antigravity-ide\\brain\\2cb3cc28-ec6a-48e5-9942-30e9f4fafb36\\.user_uploaded\\media_1789559577842.jpg';
const outputPathWhite = path.join(__dirname, 'public', 'logo-transparent-white.png');
const outputPathDark = path.join(__dirname, 'public', 'logo-transparent-dark.png');
const outputPathFavicon = path.join(__dirname, 'public', 'logo.png');

async function processImage() {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const whiteLogoData = Buffer.from(data);
  const darkLogoData = Buffer.from(data);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Average brightness
    const brightness = (r + g + b) / 3;

    if (brightness > 200) {
      // White/light background -> make completely transparent
      whiteLogoData[i + 3] = 0;
      darkLogoData[i + 3] = 0;
    } else {
      // Dark text "Sumit"
      // White logo version for dark mode (Turn dark text into crisp white text with smooth edges)
      const alpha = Math.min(255, Math.max(0, Math.round((255 - brightness) * 1.5)));
      whiteLogoData[i] = 255;
      whiteLogoData[i + 1] = 255;
      whiteLogoData[i + 2] = 255;
      whiteLogoData[i + 3] = alpha;

      // Dark logo version
      darkLogoData[i] = 15;
      darkLogoData[i + 1] = 23;
      darkLogoData[i + 2] = 42;
      darkLogoData[i + 3] = alpha;
    }
  }

  // Save white text transparent logo (perfect for dark mode navbar & headers)
  await sharp(whiteLogoData, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
  .trim() // Crop extra transparent space around logo
  .png()
  .toFile(outputPathWhite);

  // Save dark text transparent logo
  await sharp(darkLogoData, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
  .trim()
  .png()
  .toFile(outputPathDark);

  // Save default transparent white logo as logo.png
  await sharp(whiteLogoData, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
  .trim()
  .png()
  .toFile(outputPathFavicon);

  console.log('Logo background removed successfully!');
}

processImage().catch(console.error);
