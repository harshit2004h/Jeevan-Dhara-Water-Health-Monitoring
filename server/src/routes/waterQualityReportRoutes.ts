import { Router } from "express";
import {
  getWaterQualityReports,
  getWaterQualityReportsByUser,
  getWaterQualityReportsByCluster,
  createWaterQualityReport,
  getWaterQualityReportById,
} from "../controllers/waterQualityReportControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", getWaterQualityReports);
router.get("/user/:cognitoId", getWaterQualityReportsByUser);
router.get("/cluster/:clusterId", getWaterQualityReportsByCluster);
router.get("/:id", getWaterQualityReportById);
router.post("/", createWaterQualityReport);

export default router;
