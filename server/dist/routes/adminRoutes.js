"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const adminControllers_1 = require("../controllers/adminControllers");
const router = (0, express_1.Router)();
// Basic admin routes
router.get("/", adminControllers_1.getAllAdmins);
router.get("/:id", adminControllers_1.getAdminById);
// Admin dashboard and management routes
router.get("/dashboard/overview", adminControllers_1.getSystemOverview);
router.get("/management/users", adminControllers_1.getUserManagement);
router.get("/management/reports", adminControllers_1.getReportsManagement);
router.get("/management/alerts", adminControllers_1.getAlertsManagement);
exports.default = router;
