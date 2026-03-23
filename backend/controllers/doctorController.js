import { Doctor } from "../models/Doctor.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createDoctorProfile = asyncHandler(async (req, res) => {
  const { userId, specialty, qualification, consultationFee, experienceYears, availability } = req.body;
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "Doctor user not found");
  if (user.role !== "DOCTOR") throw new ApiError(400, "Selected user is not a doctor");

  const exists = await Doctor.findOne({ user: userId });
  if (exists) throw new ApiError(409, "Doctor profile already exists");

  const doctor = await Doctor.create({
    user: userId,
    specialty,
    qualification,
    consultationFee,
    experienceYears,
    availability,
  });
  res.status(201).json({ success: true, doctor });
});

export const getDoctors = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const query = search ? { specialty: { $regex: search, $options: "i" } } : {};
  const doctors = await Doctor.find(query).populate("user", "-password").sort({ createdAt: -1 });
  res.json({ success: true, data: doctors });
});

export const updateDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!doctor) throw new ApiError(404, "Doctor profile not found");
  res.json({ success: true, doctor });
});

export const deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) throw new ApiError(404, "Doctor profile not found");
  await doctor.deleteOne();
  res.json({ success: true, message: "Doctor profile deleted" });
});
