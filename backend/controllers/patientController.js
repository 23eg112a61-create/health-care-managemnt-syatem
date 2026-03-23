import { Patient } from "../models/Patient.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createPatientProfile = asyncHandler(async (req, res) => {
  const { userId, bloodGroup, gender, dateOfBirth, address, emergencyContact, medicalHistory } = req.body;
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "Patient user not found");
  if (user.role !== "PATIENT") throw new ApiError(400, "Selected user is not a patient");

  const exists = await Patient.findOne({ user: userId });
  if (exists) throw new ApiError(409, "Patient profile already exists");

  const patient = await Patient.create({
    user: userId,
    bloodGroup,
    gender,
    dateOfBirth,
    address,
    emergencyContact,
    medicalHistory,
  });
  res.status(201).json({ success: true, patient });
});

export const getPatients = asyncHandler(async (req, res) => {
  const { search } = req.query;
  let query = {};
  if (search) {
    const users = await User.find({ role: "PATIENT", name: { $regex: search, $options: "i" } }).select("_id");
    query = { user: { $in: users.map((u) => u._id) } };
  }
  const patients = await Patient.find(query).populate("user", "-password").sort({ createdAt: -1 });
  res.json({ success: true, data: patients });
});

export const updatePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!patient) throw new ApiError(404, "Patient profile not found");
  res.json({ success: true, patient });
});

export const deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) throw new ApiError(404, "Patient profile not found");
  await patient.deleteOne();
  res.json({ success: true, message: "Patient profile deleted" });
});
