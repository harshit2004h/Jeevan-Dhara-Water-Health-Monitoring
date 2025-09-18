"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const alertControllers_1 = require("../controllers/alertControllers");
const router = (0, express_1.Router)();
router.post("/phone-numbers", alertControllers_1.getPhoneNumbersFromCluster);
router.post("/sms", alertControllers_1.broadcastSmsToCluster);
router.post("/calls", alertControllers_1.broadcastCallsToCluster);
exports.default = router;
