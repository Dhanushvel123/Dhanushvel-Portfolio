import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: {
      type: String,
      enum: ["Full-Stack", "Frontend"],
      default: "Full-Stack",
    },
    description: { type: String, required: true, trim: true, maxlength: 1200 },
    highlights: { type: [String], default: [] },
    techStack: { type: [String], default: [] },
    imageUrl: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);