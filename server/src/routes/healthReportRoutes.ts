import { Router } from "express";
import {
  getHealthReports,
  getHealthReportsByUser,
  getHealthReportById,
  createHealthReport,
} from "../controllers/healthReportControllers";

const router = Router();

router.get("/", getHealthReports);
router.get("/user/:congitoId", getHealthReportsByUser);
router.get("/:id", getHealthReportById);
router.post("/", createHealthReport);

export default router;