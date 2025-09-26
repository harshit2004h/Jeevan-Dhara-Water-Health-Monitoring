import { Router } from "express";
import {
  createVolunteer,
  getVolunteerById,
  deleteVolunteerById,
  updateVolunteerById,
  getPeopleSurveyedByVolunteerId,
  getVolunteerByFilter,
} from "../controllers/volunteerControllers";
import { getTasksByVolunteerId } from "../controllers/tasksControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", createVolunteer);
router.get("/",  getVolunteerByFilter);
router.get("/:cognitoId",  getVolunteerById);
router.delete("/:cognitoId",deleteVolunteerById);
router.post("/:cognitoId", updateVolunteerById);

router.get("/:cognitoId/tasks", getTasksByVolunteerId);
router.get("/:cognitoId/people-surveyed", getPeopleSurveyedByVolunteerId);

export default router;
