import { Router } from "express";
import { 
	createHealthOfficial,
    updateHealthOfficialOnboarding,
    getHealthOfficialById,
    deleteHealthOfficialById,
    updateHealthOfficialById,
    getTotalCasesByState,
    getTotalCasesByCity,
    getUsersByDisease,
    getHealthOfficialByFilter
} from "../controllers/healthOfficialControllers";

// Import functions from other controllers
import { getHealthReportsOfUserById } from "../controllers/healthReportControllers";
import { getTotalCasesByCluster } from "../controllers/locationClusterControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

// Basic health official routes
router.post("/", createHealthOfficial);
router.get("/", getHealthOfficialByFilter);
router.patch("/:cognitoId/onboarding", updateHealthOfficialOnboarding);
router.get("/:cognitoId", getHealthOfficialById);
router.delete("/:cognitoId", deleteHealthOfficialById);
router.post("/:cognitoId", updateHealthOfficialById);

// Analytics routes
router.get("/users/disease", getUsersByDisease);
router.get("/cases/state", getTotalCasesByState);
router.get("/cases/city", getTotalCasesByCity);
router.get("/cases/cluster", getTotalCasesByCluster);
router.get("/user/:userId/reports", getHealthReportsOfUserById);

export default router;