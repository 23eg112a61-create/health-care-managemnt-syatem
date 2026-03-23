import { Router } from "express";
import { deleteUser, getMe, getUsers } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();

router.get("/me", protect, getMe);
router.get("/", protect, authorizeRoles("ADMIN", "RECEPTIONIST"), getUsers);
router.get("/doctor", protect, authorizeRoles("ADMIN", "RECEPTIONIST", "PATIENT"), (req, res, next) => {
  req.query.role = "DOCTOR";
  next();
}, getUsers);
router.get("/patient", protect, authorizeRoles("ADMIN", "DOCTOR", "RECEPTIONIST"), (req, res, next) => {
  req.query.role = "PATIENT";
  next();
}, getUsers);
router.delete("/:id", protect, authorizeRoles("ADMIN"), validateObjectId("id"), deleteUser);

export default router;
