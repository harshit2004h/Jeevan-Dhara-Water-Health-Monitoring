import { Router } from "express";
import { checkUser } from "../controllers/user.controllers";

const router = Router();

// POST /api/v1/users/check
router.post("/check", checkUser);

export default router;
