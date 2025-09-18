"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const waterQualityReportControllers_1 = require("../controllers/waterQualityReportControllers");
const router = (0, express_1.Router)();
router.get("/", waterQualityReportControllers_1.getWaterQualityReports);
router.get("/user/:userId", waterQualityReportControllers_1.getWaterQualityReportsByUser);
router.post("/", waterQualityReportControllers_1.createWaterQualityReport);
exports.default = router;
