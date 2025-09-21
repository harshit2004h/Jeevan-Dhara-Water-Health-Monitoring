import { Router } from "express";
import { 
	createCommunityUser,
	getCommunityUserById
} from "../controllers/communityUserControllers";

const router = Router();

// Basic community user routes
router.post("/", createCommunityUser);
router.get("/:cognitoId", getCommunityUserById);

export default router;