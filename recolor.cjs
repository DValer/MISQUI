const Jimp = require('jimp');

async function processImage() {
  const imagePath = 'public/peru-map-map-of-peru-png.png';
  let img;
  try {
    img = await Jimp.read(imagePath);
  } catch(e) {
    console.error("Failed to read image", e);
    return;
  }
  
  img.scan(0, 0, img.bitmap.width, img.bitmap.height, function(x, y, idx) {
    const r = this.bitmap.data[idx + 0];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    const a = this.bitmap.data[idx + 3];

    // Detect blue lines. 
    // They are relatively dark blue (R < 180, G < 180, B > R+10 AND B > G)
    if (b > r + 15 && b > g + 5 && a > 10 && r < 190 && g < 190) {
        // Change to Deep Forest Green (approx 45, 90, 39)
        // Adjust based on lightness to preserve anti-aliasing
        const lightness = (r + g + b) / 3;
        // if lightness is 100, we want exactly 45, 90, 39.
        // if lightness is 200, we want lighter green.
        const ratio = lightness / 100;
        
        this.bitmap.data[idx + 0] = Math.min(255, 45 * ratio); // R
        this.bitmap.data[idx + 1] = Math.min(255, 90 * ratio); // G
        this.bitmap.data[idx + 2] = Math.min(255, 40 * ratio); // B
    }
  });

  await img.writeAsync('public/peru-map-map-of-peru-png.png');
  console.log('Recolor complete');
}

processImage();
