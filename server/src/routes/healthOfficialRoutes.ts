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
    getHealthOfficialByFilter,
    fetchHealthOfficialsByClusterId
} from "../controllers/healthOfficialControllers";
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
router.get("/cluster/:clusterId", fetchHealthOfficialsByClusterId);

export default router;