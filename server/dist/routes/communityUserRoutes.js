"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const communityUserControllers_1 = require("../controllers/communityUserControllers");
const router = (0, express_1.Router)();
// Basic community user routes
router.post("/", communityUserControllers_1.createCommunityUser);
router.get("/:cognitoId", communityUserControllers_1.getCommunityUserById);
exports.default = router;
