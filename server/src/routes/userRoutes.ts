import { Router } from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  checkUserByCognitoId,
  updateUser,
  deleteUser,
} from "../controllers/userControllers";

const router = Router();

router.get("/", getAllUsers);
router.get("/check/:cognitoId", checkUserByCognitoId);
router.get("/:cognitoId", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
