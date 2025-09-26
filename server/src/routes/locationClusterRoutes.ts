import { Router } from "express";
import {
  getLocationClustersByFilter,
  getAllLocationClusters,
  getLocationClusterById,
  getTotalCasesByCluster,
} from "../controllers/locationClusterControllers";
import { AuthMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get("/all", getAllLocationClusters);
router.get("/cases", getTotalCasesByCluster);
router.get("/:id", getLocationClusterById);
router.get("/", getLocationClustersByFilter);

export default router;
