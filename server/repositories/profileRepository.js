import Profile from "../models/Profile.js";

export const profileRepository = {
  get: () => Profile.findOne({ key: "main" }).lean(),
  save: (data) =>
    Profile.findOneAndUpdate({ key: "main" }, data, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }).lean(),
};