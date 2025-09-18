import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Create user
export const createUser = async (req: Request, res: Response) => {
	const { userCognitoId, name, email, role, phone, abhaId, age, locationId } = req.body;

	if (!userCognitoId || !name || !email || !role || !phone || !age) {
		return res.status(400).json({ message: "All fields are required: userCognitoId, name, email, role, phone, abhaId, age, locationId." });
	}

	try {
		const newUser = await prisma.user.create({
			data: { userCognitoId, name, email, role, phone, abhaId, age, locationId },
		});
		res.status(201).json(newUser);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to create user.", error: error.message });
	}
};

// Get all users
export const getAllUsers = async (req: Request, res: Response) => {
	try {
		const users = await prisma.user.findMany();

        if(!users || users.length === 0) {
            return res.status(404).json({ message: "No users found." });
        }

		res.status(200).json(users);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch users.", error: error.message });
	}
};

// Get user by ID
export const getUserById = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "User ID is required." });
	}
	try {
		const user = await prisma.user.findUnique({
			where: { id: Number(id) },
		});
		if (!user) {
			return res.status(404).json({ message: "User not found." });
		}
		res.status(200).json(user);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to fetch user.", error: error.message });
	}
};

// Update user
export const updateUser = async (req: Request, res: Response) => {
	const { id } = req.params;
	const { name, email, role, phone, abhaId, age, locationId } = req.body;

	if (!id) {
		return res.status(400).json({ message: "User ID is required." });
	}

	if (!name && !email && !role && !phone && !abhaId && !age && !locationId) {
		return res.status(400).json({ message: "At least one field to update is required." });
	}

	try {
		const updatedUser = await prisma.user.update({
			where: { id: Number(id) },
			data: { name, email,role, phone, abhaId, age, locationId },
		});

        if(!updatedUser) {
            return res.status(404).json({ message: "User not updated" });
        }

		res.status(200).json(updatedUser);
	} catch (error: any) {
		res.status(500).json({ message: "Failed to update user.", error: error.message });
	}
};

// Delete user
export const deleteUser = async (req: Request, res: Response) => {
	const { id } = req.params;
	if (!id) {
		return res.status(400).json({ message: "User ID is required." });
	}
	try {
		await prisma.user.delete({
			where: { id: Number(id) },
		});
		res.status(204).send();
	} catch (error: any) {
		res.status(500).json({ message: "Failed to delete user.", error: error.message });
	}
};

