import { Router } from "express";
import {
  sendAlertByClusterId,
  sendAlertByClusterIdsByAdmin,
} from "../controllers/alertControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/send-alert/:clusterId", sendAlertByClusterId);
router.post("/send-alert", sendAlertByClusterIdsByAdmin);

export default router;
