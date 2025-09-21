import { Router } from "express";
import { 
	createVolunteer,
	getVolunteerById
} from "../controllers/volunteerControllers";

const router = Router();

router.post("/", createVolunteer);
router.get("/:cognitoId", getVolunteerById);

export default router;