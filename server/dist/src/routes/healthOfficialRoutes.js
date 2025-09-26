"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const healthOfficialControllers_1 = require("../controllers/healthOfficialControllers");
const router = (0, express_1.Router)();
// Basic health official routes
router.post("/", healthOfficialControllers_1.createHealthOfficial);
router.get("/", healthOfficialControllers_1.getHealthOfficialByFilter);
router.patch("/:cognitoId/onboarding", healthOfficialControllers_1.updateHealthOfficialOnboarding);
router.get("/:cognitoId", healthOfficialControllers_1.getHealthOfficialById);
router.delete("/:cognitoId", healthOfficialControllers_1.deleteHealthOfficialById);
router.post("/:cognitoId", healthOfficialControllers_1.updateHealthOfficialById);
// Analytics routes
router.get("/users/disease", healthOfficialControllers_1.getUsersByDisease);
router.get("/cases/state", healthOfficialControllers_1.getTotalCasesByState);
router.get("/cases/city", healthOfficialControllers_1.getTotalCasesByCity);
router.get("/cluster/:clusterId", healthOfficialControllers_1.fetchHealthOfficialsByClusterId);
exports.default = router;
