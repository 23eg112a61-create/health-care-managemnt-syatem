import { Router } from "express";
import { getDashboardAnalytics } from "../controllers/analyticsController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/dashboard", protect, authorizeRoles("ADMIN", "RECEPTIONIST"), getDashboardAnalytics);

export default router;
