import { profileRepository } from "../repositories/profileRepository.js";
import { sanitizeProfile } from "./contentSanitizers.js";

export const getProfile = async () => (await profileRepository.get()) ?? {};

export const saveProfile = (input) => profileRepository.save(sanitizeProfile(input));