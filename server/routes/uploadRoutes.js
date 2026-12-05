import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { HttpError } from "../middleware/httpError.js";

const router = Router();

router.post("/", requireAuth, upload.single("image"), (req, res) => {
  if (!req.file) throw new HttpError(400, "No image received");
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
});

export default router;