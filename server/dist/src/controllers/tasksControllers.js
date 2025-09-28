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
exports.completeTaskByVolunteerId = exports.getTasksByVolunteerId = exports.enrollInTask = exports.getTasksByClusterId = exports.getTasksByHealthOfficialId = exports.createTask = void 0;
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
const constituencyService_1 = require("../services/constituencyService");
const prisma = new client_1.PrismaClient();
const createTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        const { name, description, type, priority, address, city, state, postalCode, volunteerRequired, } = req.body;
        if (!name ||
            !type ||
            !address ||
            !city ||
            !state ||
            !postalCode ||
            !volunteerRequired ||
            !cognitoId) {
            return res.status(400).json({
                message: "Name, type, address, city, state, postalCode, volunteerRequired, and cognitoId are required.",
            });
        }
        // Verify health official exists
        const healthOfficial = yield prisma.healthOfficial.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        const country = "India";
        // Geocoding process
        const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
            q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
            format: "json",
            limit: "1",
            addressdetails: "1",
        }).toString()}`;
        let geocodingResponse = yield axios_1.default.get(geocodingUrl1, {
            headers: {
                "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                "Accept-Language": "en",
            },
        });
        if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
            const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({
                q: `${city}, ${state}, ${country}`,
                format: "json",
                limit: "1",
            }).toString()}`;
            geocodingResponse = yield axios_1.default.get(fallbackUrl, {
                headers: {
                    "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
                    "Accept-Language": "en",
                },
            });
        }
        const result = geocodingResponse.data[0];
        if (!result || !result.lon || !result.lat) {
            throw new Error(`Geocoding failed for address: ${address}, ${city}, ${state}`);
        }
        const longitude = parseFloat(result.lon);
        const latitude = parseFloat(result.lat);
        // Get cluster details
        const clusterDetails = (0, constituencyService_1.getConstituencyByCoordinates)(latitude, longitude);
        let locationCluster = null;
        if (clusterDetails && clusterDetails.constituency) {
            locationCluster = yield prisma.locationCluster.findFirst({
                where: { name: clusterDetails.constituency },
            });
        }
        if (!locationCluster) {
            throw new Error(`No location cluster found for constituency: ${(clusterDetails === null || clusterDetails === void 0 ? void 0 : clusterDetails.constituency) || "unknown"}. Please ensure a valid cluster exists.`);
        }
        // Create location for task
        const locationResult = yield prisma.$queryRaw `
      INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
      VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
          ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
      RETURNING id, address, city, state, country, "postalCode";
    `;
        const location = locationResult[0];
        // Create the task
        const newTask = yield prisma.task.create({
            data: {
                name,
                description,
                type: type,
                priority: priority || "MEDIUM",
                locationId: location.id,
                clusterId: locationCluster.id,
                healthOfficialId: cognitoId,
                volunteerRequired: parseInt(volunteerRequired),
                status: "ACTIVE",
            },
            include: {
                location: true,
                cluster: true,
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
            },
        });
        res.status(201).json({
            message: "Task created successfully.",
            task: newTask,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to create task.",
            error: errorMessage,
        });
    }
});
exports.createTask = createTask;
const getTasksByHealthOfficialId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        const { status, type, priority } = req.query;
        if (!cognitoId) {
            return res
                .status(400)
                .json({ message: "Health official cognito ID is required." });
        }
        // Verify health official exists
        const healthOfficial = yield prisma.healthOfficial.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!healthOfficial) {
            return res.status(404).json({ message: "Health official not found." });
        }
        // Build where conditions
        let whereConditions = {
            healthOfficialId: String(cognitoId),
        };
        if (status) {
            whereConditions.status = status.toUpperCase();
        }
        if (type) {
            whereConditions.type = type.toUpperCase();
        }
        if (priority) {
            whereConditions.priority = priority.toUpperCase();
        }
        const tasks = yield prisma.task.findMany({
            where: whereConditions,
            include: {
                location: true,
                cluster: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        city: true,
                        state: true,
                    },
                },
                volunteer: {
                    select: {
                        id: true,
                        cognitoId: true,
                        name: true,
                        email: true,
                        phone: true,
                        tasksCompleted: true,
                    },
                },
                healthOfficial: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,
                    },
                },
            },
            orderBy: [{ priority: "desc" }, { createdAt: "desc" }],
        });
        // Categorize tasks by status
        const activeTasks = tasks.filter((task) => task.status === "ACTIVE");
        const completedTasks = tasks.filter((task) => task.status === "COMPLETED");
        const cancelledTasks = tasks.filter((task) => task.status === "CANCELLED");
        const summary = {
            total: tasks.length,
            active: activeTasks.length,
            completed: completedTasks.length,
            cancelled: cancelledTasks.length,
            needingVolunteers: activeTasks.filter((task) => task.volunteerRequired > 0).length,
            assignedTasks: activeTasks.filter((task) => task.volunteerId).length,
        };
        res.status(200).json({
            message: "Tasks fetched successfully.",
            summary,
            data: tasks,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        res.status(500).json({
            message: "Failed to fetch tasks created by health official.",
            error: errorMessage,
        });
    }
});
exports.getTasksByHealthOfficialId = getTasksByHealthOfficialId;
const getTasksByClusterId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { clusterId } = req.params;
        if (!clusterId) {
            return res.status(400).json({ message: "Cluster ID is required." });
        }
        const tasks = yield prisma.task.findMany({
            where: {
                clusterId: Number(clusterId),
                status: "ACTIVE",
                volunteerRequired: { gt: 0 },
            },
            include: {
                location: true,
                healthOfficial: { select: { name: true, email: true, phone: true } },
            },
        });
        res.status(200).json(tasks);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res.status(500).json({
            message: "Failed to fetch tasks by cluster.",
            error: errorMessage,
        });
    }
});
exports.getTasksByClusterId = getTasksByClusterId;
const enrollInTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { taskId, cognitoId } = req.body;
        if (!taskId || !cognitoId) {
            return res
                .status(400)
                .json({ message: "taskId and cognitoId are required." });
        }
        // Get task and check if it exists and is available for enrollment
        const task = yield prisma.task.findFirst({
            where: {
                id: Number(taskId),
            },
        });
        if (!task) {
            return res.status(404).json({ message: "Task not found." });
        }
        if (task.status !== "ACTIVE") {
            return res.status(400).json({ message: "Task is not active." });
        }
        if (task.volunteerRequired <= 0) {
            return res.status(400).json({ message: "No volunteers required for this task." });
        }
        if (task.volunteerId) {
            return res.status(400).json({ message: "Task is already assigned to a volunteer." });
        }
        // Verify volunteer exists
        const volunteer = yield prisma.volunteer.findUnique({
            where: { cognitoId: String(cognitoId) },
        });
        if (!volunteer) {
            return res.status(404).json({ message: "Volunteer not found." });
        }
        // Enroll volunteer in task
        const updatedTask = yield prisma.task.update({
            where: {
                id: Number(taskId),
            },
            data: {
                volunteerId: cognitoId,
                volunteerRequired: { decrement: 1 },
            },
            include: {
                volunteer: true,
                location: true,
                healthOfficial: { select: { name: true, email: true, phone: true } },
            },
        });
        res
            .status(200)
            .json({ message: "Enrolled in task successfully.", task: updatedTask });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to enroll in task", error: errorMessage });
    }
});
exports.enrollInTask = enrollInTask;
const getTasksByVolunteerId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cognitoId } = req.params;
        if (!cognitoId) {
            return res.status(400).json({ message: "Cognito ID is required." });
        }
        const tasks = yield prisma.task.findMany({
            where: {
                volunteerId: String(cognitoId),
            },
            include: {
                location: true,
                healthOfficial: { select: { name: true, email: true, phone: true } },
            },
            orderBy: { createdAt: "desc" },
        });
        res.status(200).json(tasks);
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to fetch tasks.", error: errorMessage });
    }
});
exports.getTasksByVolunteerId = getTasksByVolunteerId;
const completeTaskByVolunteerId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { taskId, cognitoId } = req.body;
        if (!taskId || !cognitoId) {
            return res
                .status(400)
                .json({ message: "taskId and cogntioId are required." });
        }
        const task = yield prisma.task.findFirst({
            where: {
                id: Number(taskId),
                volunteerId: cognitoId,
            },
        });
        if (!task) {
            return res.status(404).json({ message: "Task not found for volunteer." });
        }
        if (task.status !== "ACTIVE") {
            return res
                .status(400)
                .json({ message: "Only ACTIVE tasks can be completed." });
        }
        const updatedTask = yield prisma.task.update({
            where: { id: Number(taskId) },
            data: {
                status: "COMPLETED",
                dateCompleted: new Date(),
            },
        });
        res
            .status(200)
            .json({ message: "Task completed successfully.", updatedTask });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return res
            .status(500)
            .json({ message: "Failed to complete task.", error: errorMessage });
    }
});
exports.completeTaskByVolunteerId = completeTaskByVolunteerId;
