import { Router } from "express";
import {
  getWaterQualityReports,
  getWaterQualityReportsByUser,
  createWaterQualityReport,
  getWaterQualityReportById,
} from "../controllers/waterQualityReportControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", getWaterQualityReports);
router.get("/user/:cognitoId", getWaterQualityReportsByUser);
router.get("/:id", getWaterQualityReportById);
router.post("/", createWaterQualityReport);

export default router;
