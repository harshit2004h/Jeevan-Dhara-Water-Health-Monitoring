import { Router } from "express";
import {
  getAlertByClusterId,
  sendAlertByClusterId,
  sendAlertByClusterIdsByAdmin,
} from "../controllers/alertControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/send-alert/:clusterId", sendAlertByClusterId);
router.post("/send-alert", sendAlertByClusterIdsByAdmin);
router.get("/:clusterId", getAlertByClusterId);

export default router;
