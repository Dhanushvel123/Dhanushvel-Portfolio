// Generic repository used by simple list-style content (skills, experience, education).
export const createCrudRepository = (Model, sort = { order: 1, createdAt: 1 }) => ({
  findAll: () => Model.find().sort(sort).lean(),
  create: (data) => Model.create(data),
  update: (id, data) =>
    Model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean(),
  remove: (id) => Model.findByIdAndDelete(id).lean(),
});