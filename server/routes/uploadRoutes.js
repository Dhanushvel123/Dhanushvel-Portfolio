import { Router } from "express";
import { v2 as cloudinary } from "cloudinary";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { HttpError } from "../middleware/httpError.js";

const router = Router();

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: "portfolio", resource_type: "image" }, (error, result) =>
        error ? reject(error) : resolve(result)
      )
      .end(buffer);
  });

router.post("/", requireAuth, upload.single("image"), async (req, res) => {
  if (!req.file) throw new HttpError(400, "No image received");
  if (!process.env.CLOUDINARY_URL) throw new HttpError(503, "Image storage is not configured");

  const result = await uploadToCloudinary(req.file.buffer);
  res.status(201).json({ url: result.secure_url });
});

export default router;