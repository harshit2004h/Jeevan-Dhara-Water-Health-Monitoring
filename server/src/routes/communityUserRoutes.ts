import { Router } from "express";
import { 
	getAllCommunityUsers,
	getCommunityUserById,
	getCommunityUserReports,
	getCommunityUserAlerts
} from "../controllers/communityUserControllers";

const router = Router();

// Basic community user routes
router.get("/", getAllCommunityUsers);
router.get("/:id", getCommunityUserById);

// Community user specific functionality routes
router.get("/:id/reports", getCommunityUserReports);
router.get("/:id/alerts", getCommunityUserAlerts);

export default router;