import { Router } from "express";
import {
  createVolunteer,
  getVolunteerById,
  deleteVolunteerById,
  updateVolunteerById,
  getPeopleSurveyedByVolunteerId,
  getVolunteerByFilter,
  getVolunteerByTaskId,
} from "../controllers/volunteerControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", createVolunteer);
router.get("/",  getVolunteerByFilter);
router.get("/:cognitoId",  getVolunteerById);
router.delete("/:cognitoId",deleteVolunteerById);
router.post("/:cognitoId", updateVolunteerById);
router.get("/:cognitoId/people-surveyed", getPeopleSurveyedByVolunteerId);
router.get("/task/:taskId", getVolunteerByTaskId);

export default router;
