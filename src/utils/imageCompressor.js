/**
 * Utility to compress images in-browser before uploading to Google Drive.
 * Reduces file sizes from 10MB+ down to ~200KB-400KB while preserving visual clarity.
 */

export async function compressAndProcessImage(file, maxDimension = 1400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Failed to read image file.'));

    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image.'));
      img.onload = () => {
        let { width, height } = img;

        // Calculate aspect ratio class for gallery card aesthetics
        let aspectRatio = 'aspect-square';
        const ratio = width / height;
        if (ratio < 0.75) {
          aspectRatio = 'aspect-[3/4]';
        } else if (ratio < 0.9) {
          aspectRatio = 'aspect-[4/5]';
        } else if (ratio > 1.3) {
          aspectRatio = 'aspect-[4/3]';
        }

        // Scale down dimensions if greater than maxDimension
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context.'));
          return;
        }

        // Draw image onto canvas
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to base64 jpeg
        const base64Data = canvas.toDataURL('image/jpeg', quality);

        resolve({
          base64: base64Data,
          aspectRatio,
          width,
          height,
          originalName: file.name
        });
      };

      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  });
}
