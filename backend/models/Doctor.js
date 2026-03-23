import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    specialty: { type: String, required: true, trim: true },
    qualification: { type: String, trim: true, default: "" },
    consultationFee: { type: Number, default: 500 },
    experienceYears: { type: Number, default: 1 },
    availability: [{ day: String, start: String, end: String }],
  },
  { timestamps: true }
);

export const Doctor = mongoose.model("Doctor", doctorSchema);
