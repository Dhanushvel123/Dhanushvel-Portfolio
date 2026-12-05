import fs from "fs";
import path from "path";
import multer from "multer";
import { fileURLToPath } from "url";
import { HttpError } from "./httpError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Kept so older /uploads links keep working locally. New uploads go to Cloudinary.
export const uploadDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

// Files are held in memory and streamed to Cloudinary, never saved to the server disk.
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    allowedTypes.includes(file.mimetype)
      ? cb(null, true)
      : cb(new HttpError(400, "Only JPG, PNG or WebP images are allowed")),
});