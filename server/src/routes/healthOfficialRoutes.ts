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
    getHealthReportsOfUser,
    getTotalCasesByCluster,
    createTask,
    getVolunteerByTaskId,
    getTaskCreatedByHealthOfficial
} from "../controllers/healthOfficialControllers";

const router = Router();

// Basic health official routes
router.post("/", createHealthOfficial);
router.patch("/:cognitoId/onboarding", updateHealthOfficialOnboarding);
router.get("/:cognitoId", getHealthOfficialById);
router.delete("/:cognitoId", deleteHealthOfficialById);
router.post("/:cognitoId", updateHealthOfficialById);


router.get("/", getTotalCasesByState);
router.get("/", getTotalCasesByCity);
router.get("/", getUsersByDisease);
router.get("/user/:userId/reports", getHealthReportsOfUser);
router.get("/", getTotalCasesByCluster);
router.post("/tasks", createTask);
router.get("/tasks/:taskId", getVolunteerByTaskId);
router.get("/tasks/:healthOfficialId", getTaskCreatedByHealthOfficial);

export default router;