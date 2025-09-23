import { Router } from "express";
import { 
	createCommunityUser,
	getCommunityUserById,
	fetchHealthOfficialsByClusterId,
	deleteCommunityUserById,
	updateCommunityUserById,
	getCommunityUserByFilter,
} from "../controllers/communityUserControllers";

const router = Router();

// Basic community user routes
router.post("/", createCommunityUser);
router.get("/", getCommunityUserByFilter);
router.get("/:cognitoId", getCommunityUserById);
router.delete("/:cognitoId", deleteCommunityUserById);
router.post("/:cognitoId", updateCommunityUserById);
// Fetch health officials by cluster ID
router.get("/health-officials/:clusterId", fetchHealthOfficialsByClusterId);


export default router;