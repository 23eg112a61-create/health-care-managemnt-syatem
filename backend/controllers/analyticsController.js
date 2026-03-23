import { Appointment } from "../models/Appointment.js";
import { Billing } from "../models/Billing.js";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardAnalytics = asyncHandler(async (req, res) => {
  const [users, doctors, patients, appointments, paidRevenue] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "DOCTOR" }),
    User.countDocuments({ role: "PATIENT" }),
    Appointment.countDocuments(),
    Billing.aggregate([
      { $match: { paymentStatus: "PAID" } },
      { $group: { _id: null, totalRevenue: { $sum: "$total" } } },
    ]),
  ]);

  res.json({
    success: true,
    data: {
      users,
      doctors,
      patients,
      appointments,
      totalRevenue: paidRevenue[0]?.totalRevenue || 0,
    },
  });
});
