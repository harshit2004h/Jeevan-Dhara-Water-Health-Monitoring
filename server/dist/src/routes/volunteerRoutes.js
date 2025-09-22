"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const volunteerControllers_1 = require("../controllers/volunteerControllers");
const router = (0, express_1.Router)();
router.post("/", volunteerControllers_1.createVolunteer);
router.get("/:cognitoId", volunteerControllers_1.getVolunteerById);
exports.default = router;
