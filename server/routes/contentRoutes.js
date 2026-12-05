import Skill from "../models/Skill.js";
import Experience from "../models/Experience.js";
import Education from "../models/Education.js";
import { createCrudRepository } from "../repositories/crudRepository.js";
import { createCrudUseCases } from "../usecases/crudUseCases.js";
import { createCrudController } from "../controllers/crudController.js";
import { createCrudRouter } from "./crudRouter.js";
import {
  sanitizeSkill,
  sanitizeExperience,
  sanitizeEducation,
} from "../usecases/contentSanitizers.js";

const build = (Model, sanitize, label) =>
  createCrudRouter(
    createCrudController(
      createCrudUseCases({ repository: createCrudRepository(Model), sanitize, label })
    )
  );

export const skillRoutes = build(Skill, sanitizeSkill, "Skill");
export const experienceRoutes = build(Experience, sanitizeExperience, "Experience");
export const educationRoutes = build(Education, sanitizeEducation, "Education");