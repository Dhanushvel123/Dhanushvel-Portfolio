import crypto from "crypto";
import jwt from "jsonwebtoken";
import { HttpError } from "../middleware/httpError.js";

// Compare via hashes so both buffers have equal length and timing stays constant.
const safeEqual = (a, b) => {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
};

export const login = (req, res) => {
  const { email, password } = req.body || {};
  const okEmail = safeEqual(email ?? "", process.env.ADMIN_EMAIL ?? "");
  const okPassword = safeEqual(password ?? "", process.env.ADMIN_PASSWORD ?? "");

  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !okEmail || !okPassword) {
    throw new HttpError(401, "Incorrect email or password");
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: "12h" });
  res.json({ token });
};