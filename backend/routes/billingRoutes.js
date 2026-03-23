import { Router } from "express";
import { createInvoice, deleteInvoice, getInvoices, updateInvoice } from "../controllers/billingController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();

router.use(protect);
router.get("/", getInvoices);
router.post("/", authorizeRoles("ADMIN", "RECEPTIONIST"), createInvoice);
router.put("/:id", authorizeRoles("ADMIN", "RECEPTIONIST"), validateObjectId("id"), updateInvoice);
router.patch("/:id", authorizeRoles("ADMIN", "RECEPTIONIST"), validateObjectId("id"), updateInvoice);
router.delete("/:id", authorizeRoles("ADMIN"), validateObjectId("id"), deleteInvoice);

export default router;
