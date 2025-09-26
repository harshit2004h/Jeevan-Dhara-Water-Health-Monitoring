import { Router } from "express";
import {
  getHealthReports,
  getHealthReportsOfUserById,
  getHealthReportById,
  createHealthReport,
  createHealthReportForOthers,
  getHealthReportsByCluster,
} from "../controllers/healthReportControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", getHealthReports);
router.get("/cluster/:clusterId", getHealthReportsByCluster);
router.get("/user/:cognitoId",  getHealthReportsOfUserById);
router.get("/:id",  getHealthReportById);
router.post("/",  createHealthReport);
router.post("/others",  createHealthReportForOthers);

export default router;