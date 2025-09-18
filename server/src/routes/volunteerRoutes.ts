import { Router } from "express";
import { 
	getAllVolunteers,
	getVolunteerById,
	getVolunteerReports,
	getVolunteerAlerts
} from "../controllers/volunteerControllers";

const router = Router();

// Basic volunteer routes
router.get("/", getAllVolunteers);
router.get("/:id", getVolunteerById);

// Volunteer specific functionality routes
router.get("/:id/reports", getVolunteerReports);
router.get("/:id/alerts", getVolunteerAlerts);

export default router;