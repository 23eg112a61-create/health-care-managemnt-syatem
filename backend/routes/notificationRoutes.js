import { Router } from "express";
import { getMyNotifications, markNotificationRead } from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();

router.use(protect);
router.get("/", getMyNotifications);
router.patch("/:id/read", validateObjectId("id"), markNotificationRead);

export default router;
