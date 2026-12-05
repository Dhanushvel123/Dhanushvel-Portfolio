import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getProfile, saveProfile } from "../controllers/profileController.js";

const router = Router();

router.get("/", getProfile);
router.put("/", requireAuth, saveProfile);

export default router;