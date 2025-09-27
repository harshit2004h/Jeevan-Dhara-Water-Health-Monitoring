import { Router } from "express";
import { 
	createCommunityUser,
	getCommunityUserById,
	deleteCommunityUserById,
	updateCommunityUserById,
	getCommunityUserByFilter,
	getAreaStatus,
} from "../controllers/communityUserControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

// Basic community user routes
router.post("/", createCommunityUser);
router.get("/",  getCommunityUserByFilter);
router.get("/:cognitoId", getCommunityUserById);
router.delete("/:cognitoId", deleteCommunityUserById);
router.post("/:cognitoId", updateCommunityUserById);
router.get("/area-status/:clusterId", getAreaStatus);

export default router;