import { Prescription } from "../models/Prescription.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const addPrescription = asyncHandler(async (req, res) => {
  const { patientId, medicines = [], diagnosis = "", notes = "" } = req.body;
  if (!patientId) throw new ApiError(400, "patientId is required");
  const prescription = await Prescription.create({
    patient: patientId,
    doctor: req.user._id,
    medicines,
    diagnosis,
    notes,
  });
  res.status(201).json({ success: true, prescription });
});

export const getAllPrescriptions = asyncHandler(async (req, res) => {
  const query = {};
  if (req.user.role === "DOCTOR") query.doctor = req.user._id;
  if (req.user.role === "PATIENT") query.patient = req.user._id;
  const prescriptions = await Prescription.find(query)
    .populate("doctor", "name email")
    .populate("patient", "name email")
    .sort({ createdAt: -1 });
  res.json({ success: true, data: prescriptions });
});

export const updatePrescription = asyncHandler(async (req, res) => {
  const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!prescription) throw new ApiError(404, "Prescription not found");
  res.json({ success: true, prescription });
});
