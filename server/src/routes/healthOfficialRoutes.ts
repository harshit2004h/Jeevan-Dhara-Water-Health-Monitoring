import { Router } from "express";
import { 
	createHealthOfficial,
    updateHealthOfficialOnboarding,
    getHealthOfficialById
} from "../controllers/healthOfficialControllers";

const router = Router();

// Basic health official routes
router.post("/", createHealthOfficial);
router.patch("/:cognitoId/onboarding", updateHealthOfficialOnboarding);
router.get("/:cognitoId", getHealthOfficialById);


export default router;