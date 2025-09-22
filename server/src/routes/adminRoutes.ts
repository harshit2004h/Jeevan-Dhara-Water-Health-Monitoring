import { Router } from "express";
import { 
	createAdmin,
	getAdminById,
	deleteAdminById,
	updateAdminById,
	showAllUsers,
	showAllHealthOfficials,
	showAllVolunteers,
	showAllCommunityUsers,
	sendAlertByClusterId,
	deleteCommunityUserById,
	updateCommunityUserById,
	deleteHealthOfficialById,
	updateHealthOfficialById,
	deleteVolunteerById,
	updateVolunteerById
} from "../controllers/adminControllers";

const router = Router();

// Basic admin routes
router.post("/", createAdmin);
router.get("/:cognitoId", getAdminById);
router.delete("/:cognitoId", deleteAdminById);
router.post("/:cognitoId", updateAdminById);


//showing different types of users
router.get("/", showAllUsers);
router.get("/health-officials", showAllHealthOfficials);
router.get("/volunteers", showAllVolunteers);
router.get("/community-users", showAllCommunityUsers);


//send alert to a cluster
router.post("/send-alert/:clusterId", sendAlertByClusterId);

//manage different types of users
router.delete("/community-user/:cognitoId", deleteCommunityUserById);
router.post("/community-user/:cognitoId", updateCommunityUserById);

router.delete("/health-official/:cognitoId", deleteHealthOfficialById);
router.post("/health-official/:cognitoId", updateHealthOfficialById);

router.delete("/volunteer/:cognitoId", deleteVolunteerById);
router.post("/volunteer/:cognitoId", updateVolunteerById);


export default router;