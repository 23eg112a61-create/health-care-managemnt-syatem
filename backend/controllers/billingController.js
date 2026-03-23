import { Billing } from "../models/Billing.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function invoiceNo() {
  return `INV-${Date.now()}`;
}

export const createInvoice = asyncHandler(async (req, res) => {
  const { patient, appointment, amount = 0, tax = 0, discount = 0, paymentMethod, paymentStatus } = req.body;
  if (!patient) throw new ApiError(400, "patient is required");
  const total = Number(amount) + Number(tax) - Number(discount);

  const bill = await Billing.create({
    patient,
    appointment,
    invoiceNo: invoiceNo(),
    amount,
    tax,
    discount,
    total,
    paymentMethod,
    paymentStatus,
  });
  res.status(201).json({ success: true, bill });
});

export const getInvoices = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, paymentStatus } = req.query;
  const query = {};
  if (paymentStatus) query.paymentStatus = paymentStatus;
  if (req.user.role === "PATIENT") query.patient = req.user._id;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Billing.find(query)
      .populate("patient", "name email")
      .populate("appointment", "appointmentDate status")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 }),
    Billing.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  });
});

export const updateInvoice = asyncHandler(async (req, res) => {
  const bill = await Billing.findById(req.params.id);
  if (!bill) throw new ApiError(404, "Invoice not found");

  Object.assign(bill, req.body);
  if ("amount" in req.body || "tax" in req.body || "discount" in req.body) {
    bill.total = Number(bill.amount) + Number(bill.tax) - Number(bill.discount);
  }
  await bill.save();
  res.json({ success: true, bill });
});

export const deleteInvoice = asyncHandler(async (req, res) => {
  const bill = await Billing.findById(req.params.id);
  if (!bill) throw new ApiError(404, "Invoice not found");
  await bill.deleteOne();
  res.json({ success: true, message: "Invoice deleted" });
});
