import * as useCases from "../usecases/profileUseCases.js";

export const getProfile = async (_req, res) => {
  res.json(await useCases.getProfile());
};

export const saveProfile = async (req, res) => {
  res.json(await useCases.saveProfile(req.body));
};