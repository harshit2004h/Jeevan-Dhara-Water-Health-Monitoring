"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcastCallsToCluster = exports.broadcastSmsToCluster = exports.getPhoneNumbersFromCluster = void 0;
const client_1 = require("@prisma/client");
const twilio_1 = __importDefault(require("twilio"));
const prisma = new client_1.PrismaClient();
const twilioClient = (0, twilio_1.default)(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const getPhoneNumbersFromCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { clusterId } = req.body;
    try {
        const usersToAlert = yield prisma.user.findMany({
            where: {
                location: {
                    clusterId: parseInt(clusterId),
                },
            },
            select: {
                id: true,
                name: true,
                phone: true,
            },
        });
        res.status(200).json(usersToAlert);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch phone numbers.", error: error.message });
    }
});
exports.getPhoneNumbersFromCluster = getPhoneNumbersFromCluster;
// BROADCASTS SMS MESSAGES
const broadcastSmsToCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { clusterId } = req.body;
    if (!clusterId) {
        return res.status(400).json({ message: "clusterId are required." });
    }
    try {
        const usersToAlert = yield prisma.user.findMany({
            where: {
                location: { clusterId: clusterId },
            },
        });
        if (usersToAlert.length === 0) {
            return res.status(200).json({ success: true, message: "No users found for this cluster." });
        }
        const newAlert = yield prisma.alert.create({
            data: {
                message: "CRITICAL Health Alert: Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately.",
                severity: "CRITICAL",
                clusterId,
                notifiedUsers: {
                    connect: usersToAlert.map((user) => ({ id: user.id })),
                },
            },
        });
        for (const user of usersToAlert) {
            try {
                yield twilioClient.messages.create({
                    body: 'CRITICAL Health Alert:Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately. - Health Authority',
                    from: process.env.TWILIO_PHONE_NUMBER,
                    to: user.phone,
                });
            }
            catch (error) {
                console.error(`Failed to send SMS to user ${user.id}: ${error.message}`);
            }
        }
        res.status(200).json({ success: true, message: `SMS broadcast initiated for ${usersToAlert.length} users.` });
    }
    catch (error) {
        res.status(500).json({ success: false, error: "SMS broadcast failed." });
    }
});
exports.broadcastSmsToCluster = broadcastSmsToCluster;
// BROADCASTS PHONE CALLS
const broadcastCallsToCluster = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { clusterId } = req.body;
    if (!clusterId) {
        return res.status(400).json({ message: "clusterId are required." });
    }
    try {
        const usersToAlert = yield prisma.user.findMany({
            where: {
                location: { clusterId: clusterId },
            },
        });
        if (usersToAlert.length === 0) {
            return res.status(200).json({ success: true, message: "No users found for this cluster." });
        }
        const newAlert = yield prisma.alert.create({
            data: {
                message: "CRITICAL Health Alert: Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately.",
                severity: "CRITICAL",
                clusterId,
                notifiedUsers: {
                    connect: usersToAlert.map((user) => ({ id: user.id })),
                },
            },
        });
        for (const user of usersToAlert) {
            try {
                yield twilioClient.calls.create({
                    twiml: `<Response>
                              <Say language="hi-IN">
                                    CRITICAL Health Alert:Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately. - Health Authority
                              </Say>
                        </Response>`,
                    from: process.env.TWILIO_PHONE_NUMBER,
                    to: user.phone,
                });
            }
            catch (error) {
                console.error(`Failed to call user ${user.id}: ${error.message}`);
            }
        }
        res.status(200).json({ success: true, message: `Call broadcast initiated for ${usersToAlert.length} users.` });
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Call broadcast failed." });
    }
});
exports.broadcastCallsToCluster = broadcastCallsToCluster;
