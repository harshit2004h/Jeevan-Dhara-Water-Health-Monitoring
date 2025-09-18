import { Router } from "express";
import { 
	getAllHealthOfficials,
	getHealthOfficialById,
	getHealthReportsOverview,
	getDiseaseOutbreakAnalysis
} from "../controllers/healthOfficialControllers";

const router = Router();

// Basic health official routes
router.get("/", getAllHealthOfficials);
router.get("/:id", getHealthOfficialById);

// Health official specific functionality routes
router.get("/:id/reports-overview", getHealthReportsOverview);
router.get("/:id/disease-analysis", getDiseaseOutbreakAnalysis);

export default router;