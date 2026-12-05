import mongoose from "mongoose";
import { HttpError } from "../middleware/httpError.js";

export const createCrudUseCases = ({ repository, sanitize, label }) => {
  const assertId = (id) => {
    if (!mongoose.isValidObjectId(id)) throw new HttpError(400, `Invalid ${label} id`);
  };

  return {
    list: () => repository.findAll(),
    create: (input) => repository.create(sanitize(input)),
    update: async (id, input) => {
      assertId(id);
      const item = await repository.update(id, sanitize(input));
      if (!item) throw new HttpError(404, `${label} not found`);
      return item;
    },
    remove: async (id) => {
      assertId(id);
      const item = await repository.remove(id);
      if (!item) throw new HttpError(404, `${label} not found`);
    },
  };
};