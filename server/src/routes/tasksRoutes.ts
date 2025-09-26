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

router.post("/:cognitoId", createTask);
router.get("/health-official/:cognitoId", getTasksByHealthOfficialId);
router.get("/cluster/:clusterId", getTasksByClusterId);
router.get("/volunteer/:cognitoId", getTasksByVolunteerId);
router.post("/enroll", enrollInTask);
router.post("/complete", completeTaskByVolunteerId);

export default router;
