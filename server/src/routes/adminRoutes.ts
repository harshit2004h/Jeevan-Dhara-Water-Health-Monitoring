import { Router } from "express";
import { 
	createAdmin,
	getAdminById,
} from "../controllers/adminControllers";

const router = Router();

// Basic admin routes
router.post("/", createAdmin);
router.get("/:cognitoId", getAdminById);

export default router;