"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tasksControllers_1 = require("../controllers/tasksControllers");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = (0, express_1.Router)();
// Create task (by health official)
router.post("/:cognitoId", tasksControllers_1.createTask);
// Get tasks by health official
router.get("/health-official/:cognitoId", (0, authMiddleware_1.AuthMiddleware)(["HEALTH_OFFICIAL", "ADMIN"]), tasksControllers_1.getTasksByHealthOfficialId);
// Get tasks by cluster (for volunteers to see available tasks)
router.get("/cluster/:clusterId", (0, authMiddleware_1.AuthMiddleware)(["VOLUNTEER", "HEALTH_OFFICIAL", "ADMIN"]), tasksControllers_1.getTasksByClusterId);
// Get tasks by volunteer
router.get("/volunteer/:cognitoId", (0, authMiddleware_1.AuthMiddleware)(["VOLUNTEER", "ADMIN"]), tasksControllers_1.getTasksByVolunteerId);
// Enroll volunteer in task
router.post("/enroll", (0, authMiddleware_1.AuthMiddleware)(["VOLUNTEER"]), tasksControllers_1.enrollInTask);
// Complete task by volunteer
router.post("/complete", (0, authMiddleware_1.AuthMiddleware)(["VOLUNTEER"]), tasksControllers_1.completeTaskByVolunteerId);
exports.default = router;
