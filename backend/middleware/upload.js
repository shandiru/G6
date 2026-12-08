// Handles secure multi-image uploads with magic-byte verification, sharp compression, and safe deletion.
import crypto from 'crypto';
import fs from 'fs/promises';
import multer from 'multer';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOADS_ROOT = path.resolve(__dirname, '../uploads');

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 10;

const uploadMemory = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES },
});

export const uploadImagesMiddleware = uploadMemory.array('images', MAX_FILES);

export function detectImageType(buffer) {
  if (!buffer || buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png';
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

export async function processAndSaveImages(files, folderName) {
  if (!['services', 'projects'].includes(folderName)) {
    throw new Error('Invalid upload destination');
  }
  if (!files || files.length === 0) return [];

  const targetDir = path.resolve(UPLOADS_ROOT, folderName);
  if (!targetDir.startsWith(UPLOADS_ROOT + path.sep)) {
    throw new Error('Invalid upload directory');
  }
  await fs.mkdir(targetDir, { recursive: true });

  const savedPaths = [];
  for (const file of files) {
    const detected = detectImageType(file.buffer);
    if (!detected) {
      await deleteUploadedFiles(savedPaths);
      const err = new Error('Only genuine JPG, PNG, or WEBP image files are allowed.');
      err.statusCode = 400;
      throw err;
    }

    const fileName = `${crypto.randomUUID()}.webp`;
    const destPath = path.resolve(targetDir, fileName);
    if (!destPath.startsWith(targetDir + path.sep)) {
      const err = new Error('Invalid file path');
      err.statusCode = 400;
      throw err;
    }

    await sharp(file.buffer)
      .rotate()
      .resize({ width: 1600, height: 2000, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(destPath);

    savedPaths.push(`/uploads/${folderName}/${fileName}`);
  }

  return savedPaths;
}

export async function deleteUploadedFiles(imagePaths) {
  if (!Array.isArray(imagePaths)) return;
  for (const relPath of imagePaths) {
    if (typeof relPath !== 'string' || !relPath.startsWith('/uploads/')) continue;
    const stripped = relPath.replace(/^\/uploads\//, '');
    const resolved = path.resolve(UPLOADS_ROOT, stripped);
    if (!resolved.startsWith(UPLOADS_ROOT + path.sep)) continue;
    try {
      await fs.unlink(resolved);
    } catch {
      // Ignore missing files on cleanup
    }
  }
}
