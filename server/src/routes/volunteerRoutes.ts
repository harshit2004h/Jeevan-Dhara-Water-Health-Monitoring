import { Router } from "express";
import {
  createVolunteer,
  getVolunteerById,
  deleteVolunteerById,
  updateVolunteerById,
  changeTaskStatus,
  acceptTaskByVolunteerId,
  getTasksByVolunteerId,
  createHealthReportForOthers,
  getPeopleSurveyedByVolunteerId,
  getVolunteerByFilter,
} from "../controllers/volunteerControllers";

const router = Router();

router.post("/", createVolunteer);
router.get("/", getVolunteerByFilter);
router.get("/:cognitoId", getVolunteerById);
router.delete("/:cognitoId", deleteVolunteerById);
router.post("/:cognitoId", updateVolunteerById);

router.post("/:cognitoId/accept-task/:taskId", acceptTaskByVolunteerId);
router.post("/:cognitoId/change-task-status/:taskId", changeTaskStatus);
router.get("/:cognitoId/tasks", getTasksByVolunteerId);
router.post("/:cognitoId/health-report", createHealthReportForOthers);
router.get("/:cognitoId/people-surveyed", getPeopleSurveyedByVolunteerId);

export default router;
