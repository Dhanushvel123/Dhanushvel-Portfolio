import mongoose from "mongoose";
import { projectRepository } from "../repositories/projectRepository.js";
import { HttpError } from "../middleware/httpError.js";

const splitList = (value, separator) => {
  const list = Array.isArray(value) ? value : String(value ?? "").split(separator);
  return list.map((item) => String(item).trim()).filter(Boolean);
};

const cleanUrl = (value, label) => {
  const url = String(value ?? "").trim();
  if (!url) return "";
  if (url.startsWith("/uploads/") || /^https?:\/\//i.test(url)) return url;
  throw new HttpError(400, `${label} must start with http:// or https://`);
};

const sanitize = (input = {}) => {
  const title = String(input.title ?? "").trim();
  const description = String(input.description ?? "").trim();
  if (!title) throw new HttpError(400, "Title is required");
  if (!description) throw new HttpError(400, "Description is required");

  return {
    title,
    description,
    category: input.category === "Frontend" ? "Frontend" : "Full-Stack",
    highlights: splitList(input.highlights, "\n"),
    techStack: splitList(input.techStack, /[\n,]/),
    imageUrl: cleanUrl(input.imageUrl, "Image URL"),
    liveUrl: cleanUrl(input.liveUrl, "Live URL"),
    githubUrl: cleanUrl(input.githubUrl, "GitHub URL"),
    featured: Boolean(input.featured),
    order: Number.isFinite(Number(input.order)) ? Number(input.order) : 0,
  };
};

const assertId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, "Invalid project id");
};

export const listProjects = () => projectRepository.findAll();

export const createProject = (input) => projectRepository.create(sanitize(input));

export const updateProject = async (id, input) => {
  assertId(id);
  const project = await projectRepository.update(id, sanitize(input));
  if (!project) throw new HttpError(404, "Project not found");
  return project;
};

export const deleteProject = async (id) => {
  assertId(id);
  const project = await projectRepository.remove(id);
  if (!project) throw new HttpError(404, "Project not found");
};