import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

export const createCrudRouter = (controller) => {
  const router = Router();
  router.get("/", controller.list);
  router.post("/", requireAuth, controller.create);
  router.put("/:id", requireAuth, controller.update);
  router.delete("/:id", requireAuth, controller.remove);
  return router;
};