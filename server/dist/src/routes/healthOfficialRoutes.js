"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const healthOfficialControllers_1 = require("../controllers/healthOfficialControllers");
const router = (0, express_1.Router)();
// Basic health official routes
router.post("/", healthOfficialControllers_1.createHealthOfficial);
router.patch("/:cognitoId/onboarding", healthOfficialControllers_1.updateHealthOfficialOnboarding);
router.get("/:cognitoId", healthOfficialControllers_1.getHealthOfficialById);
exports.default = router;
