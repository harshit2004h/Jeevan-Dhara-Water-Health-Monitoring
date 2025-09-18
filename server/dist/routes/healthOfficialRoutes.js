"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const healthOfficialControllers_1 = require("../controllers/healthOfficialControllers");
const router = (0, express_1.Router)();
// Basic health official routes
router.get("/", healthOfficialControllers_1.getAllHealthOfficials);
router.get("/:id", healthOfficialControllers_1.getHealthOfficialById);
// Health official specific functionality routes
router.get("/:id/reports-overview", healthOfficialControllers_1.getHealthReportsOverview);
router.get("/:id/disease-analysis", healthOfficialControllers_1.getDiseaseOutbreakAnalysis);
exports.default = router;
