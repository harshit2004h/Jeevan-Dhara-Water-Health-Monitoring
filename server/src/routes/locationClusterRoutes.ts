import { Router } from "express";
import {
  getLocationClustersByFilter,
  getAllLocationClusters,
} from "../controllers/locationClusterControllers";

const router = Router();

router.get("/all", getAllLocationClusters);
router.get("/", getLocationClustersByFilter);

export default router;
