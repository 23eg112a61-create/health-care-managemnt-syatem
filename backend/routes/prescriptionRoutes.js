import { Router } from "express";
import { addPrescription, getAllPrescriptions, updatePrescription } from "../controllers/prescriptionController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();
router.use(protect);

router.post("/add", authorizeRoles("DOCTOR"), addPrescription);
router.get("/all", getAllPrescriptions);
router.put("/update/:id", validateObjectId("id"), authorizeRoles("DOCTOR", "ADMIN"), updatePrescription);
router.patch("/update/:id", validateObjectId("id"), authorizeRoles("DOCTOR", "ADMIN"), updatePrescription);

export default router;
