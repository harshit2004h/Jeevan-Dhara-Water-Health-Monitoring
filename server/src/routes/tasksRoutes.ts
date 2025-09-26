import { Router } from "express";
import {
  createTask,
  getTasksByHealthOfficialId,
  getTasksByClusterId,
  enrollInTask,
  getTasksByVolunteerId,
  completeTaskByVolunteerId,
} from "../controllers/tasksControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

// Create task (by health official)
router.post("/:cognitoId", createTask);

// Get tasks by health official
router.get("/health-official/:cognitoId", AuthMiddleware(["HEALTH_OFFICIAL", "ADMIN"]), getTasksByHealthOfficialId);

// Get tasks by cluster (for volunteers to see available tasks)
router.get("/cluster/:clusterId", AuthMiddleware(["VOLUNTEER", "HEALTH_OFFICIAL", "ADMIN"]), getTasksByClusterId);

// Get tasks by volunteer
router.get("/volunteer/:cognitoId", AuthMiddleware(["VOLUNTEER", "ADMIN"]), getTasksByVolunteerId);

// Enroll volunteer in task
router.post("/enroll", AuthMiddleware(["VOLUNTEER"]), enrollInTask);

// Complete task by volunteer
router.post("/complete", AuthMiddleware(["VOLUNTEER"]), completeTaskByVolunteerId);

export default router;
