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
exports.getAlertByClusterId = exports.sendAlertByClusterId = exports.sendAlertByClusterIdsByAdmin = void 0;
const client_1 = require("@prisma/client");
const twilio_1 = __importDefault(require("twilio"));
const prisma = new client_1.PrismaClient();
const twilioClient = (0, twilio_1.default)(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const sendAlertByClusterIdsByAdmin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterIds, message, severity, whoToAlert, disease } = req.body;
        if (!clusterIds || !Array.isArray(clusterIds) || clusterIds.length === 0) {
            return res.status(400).json({ message: "clusterIds are required." });
        }
        if (!message || !severity || !whoToAlert) {
            return res
                .status(400)
                .json({ message: "message, severity, and whoToAlert are required." });
        }
        // Fetch users to alert based on cluster IDs and whoToAlert criteria (e.g., "ALL", "HEALTH_OFFICIALS")
        let usersToAlert = [];
        if (whoToAlert === "ALL") {
            // Fetch all user types from the specified clusters
            const [healthOfficials, volunteers, communityUsers, admins] = yield Promise.all([
                prisma.healthOfficial.findMany({
                    where: { clusterId: { in: clusterIds } },
                    select: { id: true, name: true, phone: true, email: true },
                }),
                prisma.volunteer.findMany({
                    where: { clusterId: { in: clusterIds } },
                    select: { id: true, name: true, phone: true, email: true },
                }),
                prisma.communityUser.findMany({
                    where: { clusterId: { in: clusterIds } },
                    select: { id: true, name: true, phone: true, email: true },
                }),
                prisma.admin.findMany({
                    where: { clusterId: { in: clusterIds } },
                    select: { id: true, name: true, phone: true, email: true },
                }),
            ]);
            usersToAlert = [
                ...healthOfficials.map((user) => (Object.assign(Object.assign({}, user), { userType: "HEALTH_OFFICIAL" }))),
                ...volunteers.map((user) => (Object.assign(Object.assign({}, user), { userType: "VOLUNTEER" }))),
                ...communityUsers.map((user) => (Object.assign(Object.assign({}, user), { userType: "COMMUNITY_USER" }))),
                ...admins.map((user) => (Object.assign(Object.assign({}, user), { userType: "ADMIN" }))),
            ];
        }
        else if (whoToAlert === "HEALTH_OFFICIALS") {
            // Fetch only health officials from the specified clusters
            const healthOfficials = yield prisma.healthOfficial.findMany({
                where: { clusterId: { in: clusterIds } },
                select: { id: true, name: true, phone: true, email: true },
            });
            usersToAlert = healthOfficials.map((user) => (Object.assign(Object.assign({}, user), { userType: "HEALTH_OFFICIAL" })));
        }
        else if (whoToAlert === "VOLUNTEERS") {
            // Fetch only volunteers from the specified clusters
            const volunteers = yield prisma.volunteer.findMany({
                where: { clusterId: { in: clusterIds } },
                select: { id: true, name: true, phone: true, email: true },
            });
            usersToAlert = volunteers.map((user) => (Object.assign(Object.assign({}, user), { userType: "VOLUNTEER" })));
        }
        else if (whoToAlert === "COMMUNITY_USERS") {
            // Fetch only community users from the specified clusters
            const communityUsers = yield prisma.communityUser.findMany({
                where: { clusterId: { in: clusterIds } },
                select: { id: true, name: true, phone: true, email: true },
            });
            usersToAlert = communityUsers.map((user) => (Object.assign(Object.assign({}, user), { userType: "COMMUNITY_USER" })));
        }
        else if (whoToAlert === "ADMINS") {
            // Fetch only admins from the specified clusters
            const admins = yield prisma.admin.findMany({
                where: { clusterId: { in: clusterIds } },
                select: { id: true, name: true, phone: true, email: true },
            });
            usersToAlert = admins.map((user) => (Object.assign(Object.assign({}, user), { userType: "ADMIN" })));
        }
        else {
            return res.status(400).json({
                message: "Invalid whoToAlert value. Use: ALL, HEALTH_OFFICIALS, VOLUNTEERS, COMMUNITY_USERS, or ADMINS",
            });
        }
        if (usersToAlert.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No users found in the specified clusters for the given criteria.",
                alertsCreated: 0,
                usersCounted: 0,
            });
        }
        // Create alerts in the database for each cluster
        const alertsCreated = yield Promise.all(clusterIds.map((clusterId) => __awaiter(void 0, void 0, void 0, function* () {
            return yield prisma.alert.create({
                data: {
                    message: message,
                    description: `Alert sent to ${whoToAlert.toLowerCase()} in cluster ${clusterId}`,
                    disease: disease,
                    severity: severity,
                    clusterId: clusterId,
                },
            });
        })));
        // Send SMS alerts to all users
        const smsResults = yield Promise.allSettled(usersToAlert.map((user) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                yield twilioClient.messages.create({
                    body: `${severity} Alert: ${message} - Health Authority`,
                    from: process.env.TWILIO_PHONE_NUMBER,
                    to: user.phone,
                });
                return { success: true, userId: user.id, name: user.name };
            }
            catch (error) {
                console.error(`Failed to send SMS to user ${user.id} (${user.name}): ${error.message}`);
                return {
                    success: false,
                    userId: user.id,
                    name: user.name,
                    error: error.message,
                };
            }
        })));
        //also call them
        const callResults = yield Promise.allSettled(usersToAlert.map((user) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                yield twilioClient.calls.create({
                    twiml: `<Response>
                                  <Say language="hi-IN">
                                        ${severity} Alert: ${message} - Health Authority
                                  </Say>
                            </Response>`,
                    from: process.env.TWILIO_PHONE_NUMBER,
                    to: user.phone,
                });
                return { success: true, userId: user.id, name: user.name };
            }
            catch (error) {
                console.error(`Failed to call user ${user.id} (${user.name}): ${error.message}`);
                return {
                    success: false,
                    userId: user.id,
                    name: user.name,
                    error: error.message,
                };
            }
        })));
        const successfulSms = smsResults.filter((result) => result.status === "fulfilled" && result.value.success).length;
        const failedSms = smsResults.filter((result) => result.status === "rejected" ||
            (result.status === "fulfilled" && !result.value.success)).length;
        res.status(200).json({
            success: true,
            message: `Alert broadcast completed`,
            alertsCreated: alertsCreated.length,
            usersCounted: usersToAlert.length,
            smsStatus: {
                successful: successfulSms,
                failed: failedSms,
                total: usersToAlert.length,
            },
            clusters: clusterIds,
            whoToAlert: whoToAlert,
        });
    }
    catch (error) {
        console.error("Error in sendAlertByClusterIds:", error);
        res.status(500).json({
            success: false,
            message: "Failed to send alerts",
        });
    }
});
exports.sendAlertByClusterIdsByAdmin = sendAlertByClusterIdsByAdmin;
const sendAlertByClusterId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.params;
        if (!clusterId) {
            return res.status(400).json({ message: "clusterId is required." });
        }
        const clusterIdNum = parseInt(clusterId);
        if (isNaN(clusterIdNum)) {
            return res.status(400).json({ message: "Invalid clusterId format." });
        }
        // Get Cluster with the latest alert
        const cluster = yield prisma.locationCluster.findUnique({
            where: { id: clusterIdNum },
            include: {
                alerts: {
                    orderBy: { createdAt: "desc" },
                    take: 1, // Get only the most recent alert
                },
            },
        });
        if (!cluster) {
            return res.status(404).json({ message: "Cluster not found." });
        }
        const currentDateTime = new Date();
        // Check if there's a recent alert within the last 2 days
        if (cluster.alerts && cluster.alerts.length > 0) {
            const lastAlertDate = new Date(cluster.alerts[0].createdAt);
            const timeDifference = currentDateTime.getTime() - lastAlertDate.getTime();
            const daysDifference = timeDifference / (1000 * 3600 * 24);
            if (daysDifference < 2) {
                return res.status(200).json({
                    success: false,
                    message: "Alert already sent within the last 2 days. No new alert sent.",
                    lastAlertSent: lastAlertDate,
                    daysSinceLastAlert: Math.round(daysDifference * 100) / 100,
                });
            }
        }
        // Calculate cluster threshold based on state population (20% of population)
        const clusterThreshold = 0.02 *
            (cluster.state === "Assam"
                ? 200000
                : cluster.state === "Arunachal Pradesh"
                    ? 20000
                    : cluster.state === "Manipur"
                        ? 40000
                        : cluster.state === "Meghalaya"
                            ? 45000
                            : cluster.state === "Mizoram"
                                ? 25000
                                : cluster.state === "Nagaland"
                                    ? 30000
                                    : cluster.state === "Sikkim"
                                        ? 15000
                                        : cluster.state === "Tripura"
                                            ? 50000
                                            : 250000);
        // Check if affected count meets or exceeds the threshold
        if (cluster.affected >= clusterThreshold) {
            // Predefined values
            const message = "CRITICAL Health Alert: Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately.";
            const severity = "CRITICAL";
            const disease = client_1.Disease.OTHER;
            // Fetch all user types from the specified cluster (send to ALL by default)
            const [healthOfficials, volunteers, communityUsers, admins] = yield Promise.all([
                prisma.healthOfficial.findMany({
                    where: { clusterId: clusterIdNum },
                    select: { id: true, name: true, phone: true, email: true },
                }),
                prisma.volunteer.findMany({
                    where: { clusterId: clusterIdNum },
                    select: { id: true, name: true, phone: true, email: true },
                }),
                prisma.communityUser.findMany({
                    where: { clusterId: clusterIdNum },
                    select: { id: true, name: true, phone: true, email: true },
                }),
                prisma.admin.findMany({
                    where: { clusterId: clusterIdNum },
                    select: { id: true, name: true, phone: true, email: true },
                }),
            ]);
            const usersToAlert = [
                ...healthOfficials.map((user) => (Object.assign(Object.assign({}, user), { userType: "HEALTH_OFFICIAL" }))),
                ...volunteers.map((user) => (Object.assign(Object.assign({}, user), { userType: "VOLUNTEER" }))),
                ...communityUsers.map((user) => (Object.assign(Object.assign({}, user), { userType: "COMMUNITY_USER" }))),
                ...admins.map((user) => (Object.assign(Object.assign({}, user), { userType: "ADMIN" }))),
            ];
            console.log(`Found users in cluster ${clusterIdNum}:`, {
                healthOfficials: healthOfficials.length,
                volunteers: volunteers.length,
                communityUsers: communityUsers.length,
                admins: admins.length,
                total: usersToAlert.length,
            });
            if (usersToAlert.length === 0) {
                return res.status(200).json({
                    success: true,
                    message: "No users found in the specified cluster.",
                    alertsCreated: 0,
                    usersCounted: 0,
                    cluster: {
                        id: clusterIdNum,
                        name: cluster.name,
                        state: cluster.state,
                        city: cluster.city,
                    },
                });
            }
            // Filter users with valid phone numbers
            const usersWithValidPhones = usersToAlert.filter((user) => {
                var _a;
                const phone = (_a = user.phone) === null || _a === void 0 ? void 0 : _a.trim();
                return phone && phone.length >= 10; // Basic phone validation
            });
            if (usersWithValidPhones.length === 0) {
                console.warn(`No users with valid phone numbers found in cluster ${clusterIdNum}`);
                return res.status(200).json({
                    success: false,
                    message: "No users with valid phone numbers found in the cluster.",
                    totalUsers: usersToAlert.length,
                    usersWithValidPhones: 0,
                });
            }
            console.log(`Sending alerts to ${usersWithValidPhones.length} users with valid phone numbers`);
            // Create alert in the database for the cluster
            const alertCreated = yield prisma.alert.create({
                data: {
                    message: message,
                    description: `Critical health alert sent to all users in cluster ${clusterIdNum}`,
                    disease: disease,
                    severity: severity,
                    clusterId: clusterIdNum,
                },
            });
            // Send SMS alerts to users with valid phone numbers
            const smsResults = yield Promise.allSettled(usersWithValidPhones.map((user) => __awaiter(void 0, void 0, void 0, function* () {
                try {
                    const result = yield twilioClient.messages.create({
                        body: `${severity} Alert: ${message} - Health Authority`,
                        from: process.env.TWILIO_PHONE_NUMBER,
                        to: user.phone,
                    });
                    console.log(`SMS sent successfully to ${user.name} (${user.phone}), SID: ${result.sid}`);
                    return {
                        success: true,
                        userId: user.id,
                        name: user.name,
                        sid: result.sid,
                    };
                }
                catch (error) {
                    console.error(`Failed to send SMS to user ${user.id} (${user.name}): ${error.message}`);
                    return {
                        success: false,
                        userId: user.id,
                        name: user.name,
                        error: error.message,
                    };
                }
            })));
            // Also call them
            const callResults = yield Promise.allSettled(usersWithValidPhones.map((user) => __awaiter(void 0, void 0, void 0, function* () {
                try {
                    const result = yield twilioClient.calls.create({
                        twiml: `<Response>
                      <Say language="hi-IN">
                        ${severity} Alert: ${message} - Health Authority
                      </Say>
                    </Response>`,
                        from: process.env.TWILIO_PHONE_NUMBER,
                        to: user.phone,
                    });
                    console.log(`Call initiated successfully to ${user.name} (${user.phone}), SID: ${result.sid}`);
                    return {
                        success: true,
                        userId: user.id,
                        name: user.name,
                        sid: result.sid,
                    };
                }
                catch (error) {
                    console.error(`Failed to call user ${user.id} (${user.name}): ${error.message}`);
                    return {
                        success: false,
                        userId: user.id,
                        name: user.name,
                        error: error.message,
                    };
                }
            })));
            const successfulSms = smsResults.filter((result) => result.status === "fulfilled" && result.value.success).length;
            const failedSms = smsResults.filter((result) => result.status === "rejected" ||
                (result.status === "fulfilled" && !result.value.success)).length;
            const successfulCalls = callResults.filter((result) => result.status === "fulfilled" && result.value.success).length;
            const failedCalls = callResults.filter((result) => result.status === "rejected" ||
                (result.status === "fulfilled" && !result.value.success)).length;
            console.log(`Alert broadcast summary for cluster ${clusterIdNum}:`, {
                totalUsers: usersToAlert.length,
                usersWithValidPhones: usersWithValidPhones.length,
                smsSuccess: successfulSms,
                smsFailed: failedSms,
                callsSuccess: successfulCalls,
                callsFailed: failedCalls,
            });
            res.status(200).json({
                success: true,
                message: `Critical health alert broadcast completed for cluster ${clusterIdNum}`,
                alertsCreated: 1,
                usersCounted: usersToAlert.length,
                usersWithValidPhones: usersWithValidPhones.length,
                smsStatus: {
                    successful: successfulSms,
                    failed: failedSms,
                    total: usersWithValidPhones.length,
                },
                callStatus: {
                    successful: successfulCalls,
                    failed: failedCalls,
                    total: usersWithValidPhones.length,
                },
                cluster: {
                    id: clusterIdNum,
                    name: cluster.name,
                    state: cluster.state,
                    city: cluster.city,
                    affected: cluster.affected,
                    threshold: Math.ceil(clusterThreshold),
                },
                whoToAlert: "ALL",
                alertId: alertCreated.id,
                alertMessage: message,
                severity: severity,
                disease: disease,
                timestamp: currentDateTime.toISOString(),
            });
        }
        else {
            return res.status(200).json({
                success: false,
                message: `Cluster threshold not met. Current affected: ${cluster.affected}, Required threshold: ${Math.ceil(clusterThreshold)}. No alerts sent.`,
                currentAffected: cluster.affected,
                requiredThreshold: Math.ceil(clusterThreshold),
                clusterName: cluster.name,
                clusterId: clusterIdNum,
            });
        }
    }
    catch (error) {
        console.error("Error in sendAlertByClusterId:", error);
        res.status(500).json({
            success: false,
            message: "Failed to send alerts due to server error",
            error: process.env.NODE_ENV === "development" ? error : undefined,
        });
    }
});
exports.sendAlertByClusterId = sendAlertByClusterId;
const getAlertByClusterId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.params;
        if (!clusterId) {
            return res.status(400).json({ message: "clusterId is required." });
        }
        const clusterIdNum = parseInt(clusterId);
        if (isNaN(clusterIdNum)) {
            return res.status(400).json({ message: "Invalid clusterId format." });
        }
        const alerts = yield prisma.alert.findMany({
            where: { clusterId: clusterIdNum },
            orderBy: { createdAt: "desc" },
        });
        res.status(200).json(alerts);
    }
    catch (error) {
        console.error("Error in getAlertByClusterId:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve alerts due to server error",
        });
    }
});
exports.getAlertByClusterId = getAlertByClusterId;
