export const createCrudController = (useCases) => ({
  list: async (_req, res) => {
    res.json(await useCases.list());
  },
  create: async (req, res) => {
    res.status(201).json(await useCases.create(req.body));
  },
  update: async (req, res) => {
    res.json(await useCases.update(req.params.id, req.body));
  },
  remove: async (req, res) => {
    await useCases.remove(req.params.id);
    res.json({ message: "Deleted" });
  },
});