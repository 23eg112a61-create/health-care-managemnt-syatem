import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    bloodGroup: { type: String, default: "" },
    gender: { type: String, enum: ["Male", "Female", "Other"], default: "Other" },
    dateOfBirth: { type: Date },
    address: { type: String, default: "" },
    emergencyContact: { type: String, default: "" },
    medicalHistory: [{ type: String }],
  },
  { timestamps: true }
);

export const Patient = mongoose.model("Patient", patientSchema);
