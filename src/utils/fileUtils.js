import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const deleteImage = (imageUrl) => {
    if (!imageUrl) return;

    // Reconstruct absolute path to image
    // Since `image` is stored as `/products/filename.jpg`, we inject `public` to find the physical folder
    const imagePath = path.join(__dirname, '..', '..', 'public', imageUrl);

    // Delete image asynchronously
    fs.unlink(imagePath, (err) => {
        if (err && err.code !== 'ENOENT') {
            console.error('Failed to delete image:', err);
        }
    });
};
