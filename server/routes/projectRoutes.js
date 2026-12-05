import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  getProjects,
  addProject,
  editProject,
  removeProject,
} from "../controllers/projectController.js";

const router = Router();

router.get("/", getProjects);
router.post("/", requireAuth, addProject);
router.put("/:id", requireAuth, editProject);
router.delete("/:id", requireAuth, removeProject);

export default router;