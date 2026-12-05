import Project from "../models/Project.js";

export const projectRepository = {
  findAll: () => Project.find().sort({ order: 1, createdAt: -1 }).lean(),
  findById: (id) => Project.findById(id).lean(),
  create: (data) => Project.create(data),
  update: (id, data) =>
    Project.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean(),
  remove: (id) => Project.findByIdAndDelete(id).lean(),
};