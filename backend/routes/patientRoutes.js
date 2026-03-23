import { Router } from "express";
import { createPatientProfile, deletePatient, getPatients, updatePatient } from "../controllers/patientController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();

router.use(protect);
router.get("/", authorizeRoles("ADMIN", "DOCTOR", "RECEPTIONIST"), getPatients);
router.post("/", authorizeRoles("ADMIN", "RECEPTIONIST"), createPatientProfile);
router.put("/:id", authorizeRoles("ADMIN", "RECEPTIONIST"), validateObjectId("id"), updatePatient);
router.patch("/:id", authorizeRoles("ADMIN", "RECEPTIONIST"), validateObjectId("id"), updatePatient);
router.delete("/:id", authorizeRoles("ADMIN"), validateObjectId("id"), deletePatient);

export default router;
