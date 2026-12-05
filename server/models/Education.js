import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    place: { type: String, required: true, trim: true, maxlength: 150 },
    period: { type: String, required: true, trim: true, maxlength: 60 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Education", educationSchema);