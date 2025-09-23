import { Router } from "express";
import { getLocationClustersByFilter } from "../controllers/locationClusterControllers";

const router = Router();

router.get("/", getLocationClustersByFilter);
export default router;
