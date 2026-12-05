import * as useCases from "../usecases/projectUseCases.js";

export const getProjects = async (_req, res) => {
  res.json(await useCases.listProjects());
};

export const addProject = async (req, res) => {
  res.status(201).json(await useCases.createProject(req.body));
};

export const editProject = async (req, res) => {
  res.json(await useCases.updateProject(req.params.id, req.body));
};

export const removeProject = async (req, res) => {
  await useCases.deleteProject(req.params.id);
  res.json({ message: "Project deleted" });
};