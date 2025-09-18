"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const volunteerControllers_1 = require("../controllers/volunteerControllers");
const router = (0, express_1.Router)();
// Basic volunteer routes
router.get("/", volunteerControllers_1.getAllVolunteers);
router.get("/:id", volunteerControllers_1.getVolunteerById);
// Volunteer specific functionality routes
router.get("/:id/reports", volunteerControllers_1.getVolunteerReports);
router.get("/:id/alerts", volunteerControllers_1.getVolunteerAlerts);
exports.default = router;
