"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const communityUserControllers_1 = require("../controllers/communityUserControllers");
const router = (0, express_1.Router)();
// Basic community user routes
router.get("/", communityUserControllers_1.getAllCommunityUsers);
router.get("/:id", communityUserControllers_1.getCommunityUserById);
// Community user specific functionality routes
router.get("/:id/reports", communityUserControllers_1.getCommunityUserReports);
router.get("/:id/alerts", communityUserControllers_1.getCommunityUserAlerts);
exports.default = router;
