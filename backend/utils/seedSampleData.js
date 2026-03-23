import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { User } from "../models/User.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Appointment } from "../models/Appointment.js";
import { Billing } from "../models/Billing.js";

async function seed() {
  await connectDB();
  await Promise.all([
    User.deleteMany({}),
    Doctor.deleteMany({}),
    Patient.deleteMany({}),
    Appointment.deleteMany({}),
    Billing.deleteMany({}),
  ]);

  const admin = await User.create({
    name: "System Admin",
    email: "admin@hms.com",
    phone: "+1000000000",
    password: "admin123",
    role: "ADMIN",
  });

  const doctorUser = await User.create({
    name: "Dr. Emma Watson",
    email: "doctor@hms.com",
    phone: "+1000000001",
    password: "doctor123",
    role: "DOCTOR",
  });

  const patientUser = await User.create({
    name: "John Doe",
    email: "patient@hms.com",
    phone: "+1000000002",
    password: "patient123",
    role: "PATIENT",
  });

  await Doctor.create({
    user: doctorUser._id,
    specialty: "Cardiology",
    qualification: "MBBS, MD",
    consultationFee: 800,
    experienceYears: 8,
  });

  await Patient.create({
    user: patientUser._id,
    bloodGroup: "O+",
    gender: "Male",
    address: "Downtown, City",
    emergencyContact: "+1000009999",
  });

  const appt = await Appointment.create({
    patient: patientUser._id,
    doctor: doctorUser._id,
    appointmentDate: new Date(Date.now() + 86400000),
    status: "CONFIRMED",
    reason: "Chest pain follow-up",
  });

  await Billing.create({
    patient: patientUser._id,
    appointment: appt._id,
    invoiceNo: `INV-${Date.now()}`,
    amount: 800,
    tax: 40,
    discount: 20,
    total: 820,
    paymentMethod: "CARD",
    paymentStatus: "PAID",
  });

  console.log("Seed complete");
  console.log("Admin:", admin.email, "admin123");
  console.log("Doctor:", doctorUser.email, "doctor123");
  console.log("Patient:", patientUser.email, "patient123");
  await mongoose.connection.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
