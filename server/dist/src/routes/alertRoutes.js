"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const alertControllers_1 = require("../controllers/alertControllers");
const router = (0, express_1.Router)();
router.post("/send-alert/:clusterId", alertControllers_1.sendAlertByClusterId);
router.post("/send-alert", alertControllers_1.sendAlertByClusterIdsByAdmin);
router.get("/:clusterId", alertControllers_1.getAlertByClusterId);
exports.default = router;
