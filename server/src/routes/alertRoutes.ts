import { Router } from "express";
import {
  getActiveAlerts,
  getAlertByClusterId,
  sendAlertByClusterId,
  sendAlertByClusterIdsByAdmin,
  getAllAlerts,
  getAlertById,
  updateAlertStatus,
} from "../controllers/alertControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get("/active", getActiveAlerts);
router.get("/all", getAllAlerts);
router.get("/details/:alertId", getAlertById);
router.patch("/:alertId/status", updateAlertStatus);
router.post("/send-alert/:clusterId", sendAlertByClusterId);
router.post("/send-alert", sendAlertByClusterIdsByAdmin);
router.get("/:clusterId", getAlertByClusterId);

export default router;
