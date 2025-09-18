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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.checkUserByCognitoId = exports.getAllUsers = exports.createUser = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Create user
const createUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userCognitoId, name, email, role, phoneNumber, age, address, city, state, latitude, longitude, } = req.body;
    if (!userCognitoId ||
        !name ||
        !email ||
        !role ||
        !phoneNumber ||
        !age ||
        !address ||
        !city ||
        !state ||
        !latitude ||
        !longitude) {
        return res.status(400).json({
            message: "All fields are required",
        });
    }
    //create location
    console.log("Creating location...");
    let location;
    try {
        const locationResult = yield prisma.$queryRaw `
        INSERT INTO "Location" (address, city, state, country, coordinates)
        VALUES (${address}, ${city}, ${state}, "India", 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326))
        RETURNING id, address, city, state, country;
      `;
        location = locationResult[0];
        console.log("Location created successfully:", location);
    }
    catch (locationError) {
        console.error("Location creation error:", locationError);
        return res.status(500).json({
            message: `Failed to create location: ${locationError.message}`,
        });
    }
    try {
        console.log("Creating user...");
        const newUser = yield prisma.user.create({
            data: {
                userCognitoId,
                name,
                email,
                role,
                phone: phoneNumber, // Note: Prisma schema uses 'phone', not 'phoneNumber'
                age,
                locationId: location.id,
            },
        });
        console.log("User created successfully:", newUser);
        res.status(201).json(newUser);
    }
    catch (userError) {
        console.error("User creation error:", userError);
        return res.status(500).json({
            message: `Failed to create user: ${userError.message}`,
        });
    }
});
exports.createUser = createUser;
// Get all users
const getAllUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield prisma.user.findMany();
        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No users found." });
        }
        res.status(200).json(users);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Failed to fetch users.", error: error.message });
    }
});
exports.getAllUsers = getAllUsers;
// Check if user exists by Cognito ID
const checkUserByCognitoId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { cognitoId } = req.params;
    if (!cognitoId) {
        return res.status(400).json({ message: "Cognito ID is required." });
    }
    try {
        const user = yield prisma.user.findUnique({
            where: { userCognitoId: cognitoId },
            include: {
                location: true,
            },
        });
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }
        res.status(200).json(user);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Failed to check user.", error: error.message });
    }
});
exports.checkUserByCognitoId = checkUserByCognitoId;
// Get user by ID
const getUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "User ID is required." });
    }
    try {
        const user = yield prisma.user.findUnique({
            where: { id: Number(id) },
        });
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }
        res.status(200).json(user);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Failed to fetch user.", error: error.message });
    }
});
exports.getUserById = getUserById;
// Update user
const updateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { name, email, role, phoneNumber, abhaId, age, locationId } = req.body;
    if (!id) {
        return res.status(400).json({ message: "User ID is required." });
    }
    if (!name &&
        !email &&
        !role &&
        !phoneNumber &&
        !abhaId &&
        !age &&
        !locationId) {
        return res
            .status(400)
            .json({ message: "At least one field to update is required." });
    }
    try {
        const updatedUser = yield prisma.user.update({
            where: { id: Number(id) },
            data: {
                name,
                email,
                role,
                phone: phoneNumber, // Map phoneNumber to phone field
                abhaId,
                age,
                locationId
            },
        });
        if (!updatedUser) {
            return res.status(404).json({ message: "User not updated" });
        }
        res.status(200).json(updatedUser);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Failed to update user.", error: error.message });
    }
});
exports.updateUser = updateUser;
// Delete user
const deleteUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "User ID is required." });
    }
    try {
        yield prisma.user.delete({
            where: { id: Number(id) },
        });
        res.status(204).send();
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Failed to delete user.", error: error.message });
    }
});
exports.deleteUser = deleteUser;
