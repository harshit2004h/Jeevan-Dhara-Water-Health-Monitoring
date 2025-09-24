"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const locationClusterControllers_1 = require("../controllers/locationClusterControllers");
const router = (0, express_1.Router)();
router.get("/all", locationClusterControllers_1.getAllLocationClusters);
router.get("/", locationClusterControllers_1.getLocationClustersByFilter);
exports.default = router;
