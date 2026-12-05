import mongoose from "mongoose";

const factSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

// There is only ever one profile document (key: "main").
const profileSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    name: { type: String, trim: true, default: "" },
    role: { type: String, trim: true, default: "" },
    headline: { type: String, trim: true, default: "" },
    intro: { type: String, trim: true, default: "" },
    about: { type: [String], default: [] },
    facts: { type: [factSchema], default: [] },
    email: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    linkedin: { type: String, trim: true, default: "" },
    github: { type: String, trim: true, default: "" },
    resumeUrl: { type: String, trim: true, default: "" },
    photoUrl: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);