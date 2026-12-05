import jwt from "jsonwebtoken";
import { HttpError } from "./httpError.js";

export const requireAuth = (req, _res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new HttpError(401, "Login required");
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    throw new HttpError(401, "Session expired. Please log in again");
  }
};