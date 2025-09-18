import { Router } from "express";
import { 
	getAllAdmins,
	getAdminById,
	getSystemOverview,
	getUserManagement,
	getReportsManagement,
	getAlertsManagement
} from "../controllers/adminControllers";

const router = Router();

// Basic admin routes
router.get("/", getAllAdmins);
router.get("/:id", getAdminById);

// Admin dashboard and management routes
router.get("/dashboard/overview", getSystemOverview);
router.get("/management/users", getUserManagement);
router.get("/management/reports", getReportsManagement);
router.get("/management/alerts", getAlertsManagement);

export default router;