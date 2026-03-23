import { Router } from "express";
import {
  createAppointment,
  deleteAppointment,
  getAppointments,
  updateAppointment,
  uploadMedicalReport,
} from "../controllers/appointmentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";
import { uploadReport } from "../middleware/uploadMiddleware.js";

const router = Router();

router.use(protect);
router.post("/book", authorizeRoles("PATIENT", "RECEPTIONIST"), createAppointment);
router.get("/all", getAppointments);
router.put("/update/:id", validateObjectId("id"), updateAppointment);
router.patch("/update/:id", validateObjectId("id"), updateAppointment);
router.delete("/cancel/:id", authorizeRoles("ADMIN", "RECEPTIONIST", "PATIENT"), validateObjectId("id"), deleteAppointment);
router.post("/upload-report/:id", authorizeRoles("DOCTOR", "RECEPTIONIST"), validateObjectId("id"), uploadReport.single("report"), uploadMedicalReport);

export default router;
