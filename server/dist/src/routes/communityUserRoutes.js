"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const communityUserControllers_1 = require("../controllers/communityUserControllers");
const healthOfficialControllers_1 = require("../controllers/healthOfficialControllers");
const router = (0, express_1.Router)();
// Basic community user routes
router.post("/", communityUserControllers_1.createCommunityUser);
router.get("/", communityUserControllers_1.getCommunityUserByFilter);
router.get("/:cognitoId", communityUserControllers_1.getCommunityUserById);
router.delete("/:cognitoId", communityUserControllers_1.deleteCommunityUserById);
router.post("/:cognitoId", communityUserControllers_1.updateCommunityUserById);
// Fetch health officials by cluster ID
router.get("/health-officials/:clusterId", healthOfficialControllers_1.fetchHealthOfficialsByClusterId);
exports.default = router;
