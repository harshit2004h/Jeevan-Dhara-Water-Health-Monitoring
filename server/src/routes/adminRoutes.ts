import { Router } from "express";
import { 
	createAdmin,
	getAdminById,
	deleteAdminById,
	updateAdminById,
	getUsersByFilter,
} from "../controllers/adminControllers";

const router = Router();

// Basic admin routes
router.post("/", createAdmin);
router.get("/:cognitoId", getAdminById);
router.delete("/:cognitoId", deleteAdminById);
router.post("/:cognitoId", updateAdminById);


//showing different types of users
router.get("/user/filter", getUsersByFilter);

export default router;