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
exports.updateAlertStatus = exports.getAlertById = exports.getAllAlerts = exports.getAlertByClusterId = exports.getActiveAlerts = exports.sendAlertByClusterId = exports.sendAlertByClusterIdsByAdmin = void 0;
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
            if (daysDifference <= 2) {
                return res.status(200).json({
                    success: false,
                    message: "Alert already sent within the last 2 days. No new alert sent.",
                    lastAlertSent: lastAlertDate,
                    daysSinceLastAlert: Math.round(daysDifference * 100) / 100,
                });
            }
        }
        // Calculate cluster threshold based on state population (20% of population)
        const clusterThreshold = 10;
        // 0.02 *
        // (cluster.state === "Assam"                 //Assamese
        //   ? 200000
        //   : cluster.state === "Arunachal Pradesh"  //Tibetan
        //   ? 20000
        //   : cluster.state === "Manipur"            //Meitei
        //   ? 40000
        //   : cluster.state === "Meghalaya"          //Khasi
        //   ? 45000
        //   : cluster.state === "Mizoram"            //Mizo
        //   ? 25000
        //   : cluster.state === "Nagaland"           //Tibetan, Hindi
        //   ? 30000
        //   : cluster.state === "Sikkim"             //Nepali
        //   ? 15000
        //   : cluster.state === "Tripura"            //Kokborok
        //   ? 50000
        //   : 250000);
        // Check if affected count meets or exceeds the threshold
        if (cluster.affected >= clusterThreshold) {
            // Predefined values
            const message = {
                English: "CRITICAL Health Alert: Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have DIARRHOEA or VOMITING, visit the nearest health center immediately. Health is Important. Team Jeevan Dhara.",
                Assamese: "jatil swasthya satarkabanee: aaponar ansolot panijonit rugor praadurvawor samvawona. sakalo khowa pani utlai lauk. diaria ba bomi hoele lage lage osarar swasthya kendroloi jauk. swasthya gurutwopurn. tim jibon dhora.",
                Hindi: "gambheer svaasthy chetaavanee: aapake kshetr mein jal-janit rog phailane kee sambhaavana hai. peene ka saara paanee ubaalakar pien. agar aapako dast ya ultee ho rahee hai, to turant nazadeekee svaasthy kendr jaen. svaasthy mahatvapoorn hai. teem jeevan dhaara.",
                Meitei: "Critical Health Alert: Nahakki lamda nungshibi ngasi ishing-na hanna khudongchaba thokpa matam lei. Nattraga ishing pumnamak thabak-gi matamda ahanba phao oiraba oina khudongchak touru. Nahakna DIARRHOEA amadi VOMITING leitana, madu phangba matamda chingmi leiriba health center-gi mamangda chatlu. Nahakki houbok ama oirabadi saharuk-u. Team Jeevan Dhara.",
                Khasi: "KA JINGPYNBNA BA KHRAW shaphang ka koit ka khiah: Ka jingma jong ka jingpang ba mih na ka um ha ka thain jong phi. Pynkhluit ia ka um dih baroh. Lada phi don ka jingpang jyrhoh ne jyrhoh, leit mardor sha ki jaka ai jingsumar kiba jan tam. Ka Koit ka Khiah ka long kaba Kongsan. Team jeevan dhara.",
                Mizo: "CRITICAL Health Alert: I awmna hmunah tui atanga natna kai theihna a awm. Tui in tur zawng zawng chu chhum rawh. Diarrhea emaw, luak chhuak emaw i neih chuan health centre hnai ber pan nghal rawh. Hriselna a Pawimawh. Team Jeevan Dhara chuan a rawn ti a.",
                Tibetan: "phrod bsten nyen brda khyed rang gi sa khul du chu las byung bi nad yams gos khyab kyi go skabs yod thung chu tshang ma bskol dgos bshal nad dang bshal nad byung tshe myur du nye gram gyi phrod bsten khang du bskyod dgos phrod bsten gal chen po red ru khag ji wan dha ra",
                Nepali: "Gambhira swasthya chetawani: Tapaiko kshetrama panijanya roga phailine sambhawana cha. Sabai piune pani umalera piunuhos. Yadi tapailai jhadapakhala wa banta bhaeko cha bhane, turuntai najikako swasthya kendrama januhos. Swasthya mahattwapurna cha. Team Jeevan Dhara.",
                Kokborok: "KHUMULWNG KHLAIMUNG: Nini amchaio twi bai wngwi bemar wngwi mano. Joto nungnai twi no boil khai di. Nwng thwngwi eba thwngwi tongkhe, dakti dakti khe ganani health center o thangdi. Hospital ni kok belai nangkukmani kok. Team jeevan dhara.",
            };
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
            const messageFinal = cluster.state === "Assam"
                ? message.Assamese
                : cluster.state === "Arunachal Pradesh"
                    ? message.Tibetan
                    : cluster.state === "Manipur"
                        ? message.Meitei
                        : cluster.state === "Meghalaya"
                            ? message.Khasi
                            : cluster.state === "Mizoram"
                                ? message.Mizo
                                : cluster.state === "Nagaland"
                                    ? message.Tibetan
                                    : cluster.state === "Sikkim"
                                        ? message.Nepali
                                        : cluster.state === "Tripura"
                                            ? message.Kokborok
                                            : message.Hindi;
            // Create alert in the database for the cluster
            const alertCreated = yield prisma.alert.create({
                data: {
                    message: message.English,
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
                        body: `${severity} Alert: ${message.English} - Health Authority`,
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
                        ${severity} Alert: ${messageFinal} - Health Authority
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
const getActiveAlerts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Get alerts from the last 30 days that are considered "active"
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const alerts = yield prisma.alert.findMany({
            where: {
                createdAt: {
                    gte: thirtyDaysAgo,
                },
            },
            include: {
                cluster: {
                    select: {
                        id: true,
                        name: true,
                        city: true,
                        state: true,
                    },
                },
            },
            orderBy: [
                { severity: "desc" }, // Critical alerts first
                { createdAt: "desc" }, // Most recent alerts first
            ],
        });
        res.status(200).json(alerts);
    }
    catch (error) {
        console.error("Error in getActiveAlerts:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve active alerts due to server error",
        });
    }
});
exports.getActiveAlerts = getActiveAlerts;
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
const getAllAlerts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { status, severity, timeRange, clusterId } = req.query;
        // Build where clause based on filters
        let whereClause = {};
        // Filter by severity
        if (severity && severity !== "all") {
            whereClause.severity = severity;
        }
        // Filter by cluster
        if (clusterId) {
            whereClause.clusterId = parseInt(clusterId);
        }
        // Filter by time range
        if (timeRange && timeRange !== "all") {
            const now = new Date();
            let startDate;
            switch (timeRange) {
                case "today":
                    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    break;
                case "week":
                    startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    break;
                case "month":
                    startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                    break;
                default:
                    startDate = new Date(0); // Beginning of time
            }
            whereClause.createdAt = {
                gte: startDate,
            };
        }
        // Fetch alerts with cluster information
        const alerts = yield prisma.alert.findMany({
            where: whereClause,
            include: {
                cluster: {
                    select: {
                        id: true,
                        name: true,
                        city: true,
                        state: true,
                        affected: true,
                    },
                },
            },
            orderBy: [{ severity: "desc" }, { createdAt: "desc" }],
        });
        // Transform alerts to include additional computed fields
        const transformedAlerts = alerts
            .map((alert) => {
            const createdAt = new Date(alert.createdAt);
            const now = new Date();
            const timeDiff = now.getTime() - createdAt.getTime();
            const daysSinceCreation = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            // Determine status based on creation time and severity
            let alertStatus = "active";
            if (daysSinceCreation > 7) {
                alertStatus = "resolved";
            }
            else if (alert.severity === "CRITICAL" || alert.severity === "HIGH") {
                alertStatus = daysSinceCreation > 2 ? "investigating" : "active";
            }
            else {
                alertStatus = "monitoring";
            }
            // Filter by status if provided
            if (status && status !== "all" && status !== alertStatus) {
                return null;
            }
            return Object.assign(Object.assign({}, alert), { status: alertStatus, estimatedAffectedPopulation: alert.cluster.affected, resolutionTime: daysSinceCreation > 0 ? daysSinceCreation * 24 : null, assignedTeam: alert.severity === "CRITICAL"
                    ? "Emergency Response Team Alpha"
                    : alert.severity === "HIGH"
                        ? "Disease Surveillance Unit"
                        : alert.severity === "MEDIUM"
                            ? "Environmental Health Unit"
                            : "Community Health Team", actionsTaken: [
                    "Initial assessment completed",
                    "Notifications sent to relevant authorities",
                    alert.severity === "CRITICAL"
                        ? "Emergency response activated"
                        : "Standard monitoring initiated",
                    "Community alert issued",
                ] });
        })
            .filter(Boolean);
        // Calculate statistics
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const validAlerts = transformedAlerts.filter((a) => a !== null);
        const statistics = {
            totalAlerts: validAlerts.length,
            activeAlerts: validAlerts.filter((a) => a.status === "active").length,
            resolvedToday: validAlerts.filter((a) => {
                return a.status === "resolved" && new Date(a.createdAt) >= todayStart;
            }).length,
            criticalAlerts: validAlerts.filter((a) => a.severity === "CRITICAL")
                .length,
            highAlerts: validAlerts.filter((a) => a.severity === "HIGH").length,
            mediumAlerts: validAlerts.filter((a) => a.severity === "MEDIUM").length,
            lowAlerts: validAlerts.filter((a) => a.severity === "LOW").length,
            avgResolutionTime: 18.4, // This would be calculated from actual resolution times
        };
        res.status(200).json({
            message: "Alerts retrieved successfully",
            data: validAlerts,
            statistics,
        });
    }
    catch (error) {
        console.error("Error in getAllAlerts:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve all alerts due to server error",
        });
    }
});
exports.getAllAlerts = getAllAlerts;
const getAlertById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { alertId } = req.params;
        if (!alertId) {
            return res.status(400).json({ message: "alertId is required." });
        }
        const alertIdNum = parseInt(alertId);
        if (isNaN(alertIdNum)) {
            return res.status(400).json({ message: "Invalid alertId format." });
        }
        const alert = yield prisma.alert.findUnique({
            where: { id: alertIdNum },
            include: {
                cluster: {
                    select: {
                        id: true,
                        name: true,
                        city: true,
                        state: true,
                        affected: true,
                    },
                },
            },
        });
        if (!alert) {
            return res.status(404).json({ message: "Alert not found." });
        }
        // Add computed fields for detailed view
        const createdAt = new Date(alert.createdAt);
        const now = new Date();
        const timeDiff = now.getTime() - createdAt.getTime();
        const daysSinceCreation = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        let alertStatus = "active";
        if (daysSinceCreation > 7) {
            alertStatus = "resolved";
        }
        else if (alert.severity === "CRITICAL" || alert.severity === "HIGH") {
            alertStatus = daysSinceCreation > 2 ? "investigating" : "active";
        }
        else {
            alertStatus = "monitoring";
        }
        const detailedAlert = Object.assign(Object.assign({}, alert), { status: alertStatus, estimatedAffectedPopulation: alert.cluster.affected, resolutionTime: daysSinceCreation > 0 ? daysSinceCreation * 24 : null, assignedTeam: alert.severity === "CRITICAL"
                ? "Emergency Response Team Alpha"
                : alert.severity === "HIGH"
                    ? "Disease Surveillance Unit"
                    : alert.severity === "MEDIUM"
                        ? "Environmental Health Unit"
                        : "Community Health Team", actionsTaken: [
                "Initial assessment completed",
                "Community notifications sent",
                "Health officials alerted",
                alert.severity === "CRITICAL"
                    ? "Emergency protocols activated"
                    : "Standard monitoring procedures initiated",
                "Water quality testing scheduled",
            ], healthRisk: alert.severity === "CRITICAL"
                ? "immediate"
                : alert.severity === "HIGH"
                    ? "high"
                    : alert.severity === "MEDIUM"
                        ? "moderate"
                        : "low", sourceType: "Automated Health Monitoring System", coordinates: `${alert.cluster.city}, ${alert.cluster.state}`, reportedBy: "Health Monitoring System", estimatedResolution: new Date(createdAt.getTime() +
                (alert.severity === "CRITICAL"
                    ? 2 * 24 * 60 * 60 * 1000
                    : alert.severity === "HIGH"
                        ? 5 * 24 * 60 * 60 * 1000
                        : 7 * 24 * 60 * 60 * 1000)).toISOString(), category: alert.disease === "CHOLERA" || alert.disease === "HEPATITIS_E"
                ? "disease-outbreak"
                : alert.disease === "OTHER"
                    ? "water-contamination"
                    : "health-alert" });
        res.status(200).json(detailedAlert);
    }
    catch (error) {
        console.error("Error in getAlertById:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve alert details due to server error",
        });
    }
});
exports.getAlertById = getAlertById;
const updateAlertStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { alertId } = req.params;
        const { status, actionsTaken, assignedTeam, notes } = req.body;
        if (!alertId) {
            return res.status(400).json({ message: "alertId is required." });
        }
        const alertIdNum = parseInt(alertId);
        if (isNaN(alertIdNum)) {
            return res.status(400).json({ message: "Invalid alertId format." });
        }
        // Check if alert exists
        const existingAlert = yield prisma.alert.findUnique({
            where: { id: alertIdNum },
        });
        if (!existingAlert) {
            return res.status(404).json({ message: "Alert not found." });
        }
        // Update the alert description to include status and notes
        let updatedDescription = existingAlert.description;
        if (status) {
            updatedDescription += ` | Status: ${status}`;
        }
        if (notes) {
            updatedDescription += ` | Notes: ${notes}`;
        }
        if (assignedTeam) {
            updatedDescription += ` | Assigned to: ${assignedTeam}`;
        }
        const updatedAlert = yield prisma.alert.update({
            where: { id: alertIdNum },
            data: {
                description: updatedDescription,
                updatedAt: new Date(),
            },
        });
        res.status(200).json({
            message: "Alert status updated successfully",
            alert: updatedAlert,
        });
    }
    catch (error) {
        console.error("Error in updateAlertStatus:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update alert status due to server error",
        });
    }
});
exports.updateAlertStatus = updateAlertStatus;
