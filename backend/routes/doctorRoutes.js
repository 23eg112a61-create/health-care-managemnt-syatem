import { Router } from "express";
import { createDoctorProfile, deleteDoctor, getDoctors, updateDoctor } from "../controllers/doctorController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();

router.use(protect);
router.get("/", getDoctors);
router.post("/", authorizeRoles("ADMIN", "RECEPTIONIST"), createDoctorProfile);
router.put("/:id", authorizeRoles("ADMIN", "RECEPTIONIST"), validateObjectId("id"), updateDoctor);
router.patch("/:id", authorizeRoles("ADMIN", "RECEPTIONIST"), validateObjectId("id"), updateDoctor);
router.delete("/:id", authorizeRoles("ADMIN"), validateObjectId("id"), deleteDoctor);

export default router;
