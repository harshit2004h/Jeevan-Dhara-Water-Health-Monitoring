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
router.get("/user/filter", adminControllers_1.getUsersByFilter);
exports.default = router;
