"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const adminControllers_1 = require("../controllers/adminControllers");
const router = (0, express_1.Router)();
// Basic admin routes
router.post("/", adminControllers_1.createAdmin);
router.get("/:cognitoId", adminControllers_1.getAdminById);
router.delete("/:cognitoId", adminControllers_1.deleteAdminById);
router.post("/:cognitoId", adminControllers_1.updateAdminById);
//showing different types of users
router.get("/", adminControllers_1.showAllUsers);
router.get("/health-officials", adminControllers_1.showAllHealthOfficials);
router.get("/volunteers", adminControllers_1.showAllVolunteers);
router.get("/community-users", adminControllers_1.showAllCommunityUsers);
//send alert to a cluster
router.post("/send-alert/:clusterId", adminControllers_1.sendAlertByClusterId);
//manage different types of users
router.delete("/community-user/:cognitoId", adminControllers_1.deleteCommunityUserById);
router.post("/community-user/:cognitoId", adminControllers_1.updateCommunityUserById);
router.delete("/health-official/:cognitoId", adminControllers_1.deleteHealthOfficialById);
router.post("/health-official/:cognitoId", adminControllers_1.updateHealthOfficialById);
router.delete("/volunteer/:cognitoId", adminControllers_1.deleteVolunteerById);
router.post("/volunteer/:cognitoId", adminControllers_1.updateVolunteerById);
exports.default = router;
