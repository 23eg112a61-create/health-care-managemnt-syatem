import mongoose from "mongoose";

const billingSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
    invoiceNo: { type: String, required: true, unique: true },
    amount: { type: Number, required: true, min: 0 },
    tax: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, enum: ["CASH", "CARD", "UPI", "NET_BANKING"], default: "CASH" },
    paymentStatus: { type: String, enum: ["UNPAID", "PAID", "PARTIAL"], default: "UNPAID" },
    issuedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Billing = mongoose.model("Billing", billingSchema);
