import { Appointment } from "../models/Appointment.js";
import { Notification } from "../models/Notification.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createAppointment = asyncHandler(async (req, res) => {
  const { doctorId, appointmentDate, date, reason } = req.body;
  const finalDate = appointmentDate || date;
  if (!doctorId || !finalDate) throw new ApiError(400, "doctorId and appointmentDate are required");

  const appointment = await Appointment.create({
    patient: req.user._id,
    doctor: doctorId,
    appointmentDate: finalDate,
    reason,
  });

  await Notification.create({
    user: doctorId,
    title: "New appointment",
    message: `New appointment requested by ${req.user.name}`,
    type: "INFO",
  });

  res.status(201).json({ success: true, appointment });
});

export const getAppointments = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const query = {};
  if (status) query.status = status;
  if (req.user.role === "DOCTOR") query.doctor = req.user._id;
  if (req.user.role === "PATIENT") query.patient = req.user._id;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Appointment.find(query)
      .populate("doctor", "name email role")
      .populate("patient", "name email role")
      .skip(skip)
      .limit(Number(limit))
      .sort({ appointmentDate: -1 }),
    Appointment.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  });
});

export const updateAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new ApiError(404, "Appointment not found");

  if (req.user.role === "PATIENT" && String(appointment.patient) !== String(req.user._id)) {
    throw new ApiError(403, "Not allowed");
  }
  if (req.user.role === "DOCTOR" && String(appointment.doctor) !== String(req.user._id)) {
    throw new ApiError(403, "Not allowed");
  }

  Object.assign(appointment, req.body);
  await appointment.save();
  res.json({ success: true, appointment });
});

export const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new ApiError(404, "Appointment not found");
  await appointment.deleteOne();
  res.json({ success: true, message: "Appointment removed" });
});

export const uploadMedicalReport = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new ApiError(404, "Appointment not found");
  if (!req.file) throw new ApiError(400, "Report file is required");

  appointment.reportFileUrl = `/uploads/reports/${req.file.filename}`;
  await appointment.save();
  res.json({ success: true, reportFileUrl: appointment.reportFileUrl, appointment });
});
