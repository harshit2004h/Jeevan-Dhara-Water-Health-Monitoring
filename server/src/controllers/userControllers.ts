import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Create user
export const createUser = async (req: Request, res: Response) => {
  const {
    userCognitoId,
    name,
    email,
    role,
    phoneNumber,
    age,
    address,
    city,
    state,
    latitude,
    longitude,
  } = req.body;

  if (
    !userCognitoId ||
    !name ||
    !email ||
    !role ||
    !phoneNumber ||
    !age ||
    !address ||
    !city ||
    !state ||
    !latitude ||
    !longitude
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  //create location
  console.log("Creating location...");
  let location;
  try {
    const locationResult = await prisma.$queryRaw<any[]>`
        INSERT INTO "Location" (address, city, state, country, coordinates)
        VALUES (${address}, ${city}, ${state}, "India", 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326))
        RETURNING id, address, city, state, country;
      `;
    location = locationResult[0];
    console.log("Location created successfully:", location);
  } catch (locationError: any) {
    console.error("Location creation error:", locationError);
    return res.status(500).json({
      message: `Failed to create location: ${locationError.message}`,
    });
  }

  try {
    console.log("Creating user...");
    const newUser = await prisma.user.create({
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
  } catch (userError: any) {
    console.error("User creation error:", userError);
    return res.status(500).json({
      message: `Failed to create user: ${userError.message}`,
    });
  }
};

// Get all users
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();

    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No users found." });
    }

    res.status(200).json(users);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Failed to fetch users.", error: error.message });
  }
};

// Check if user exists by Cognito ID
export const checkUserByCognitoId = async (req: Request, res: Response) => {
  const { cognitoId } = req.params;
  if (!cognitoId) {
    return res.status(400).json({ message: "Cognito ID is required." });
  }
  try {
    const user = await prisma.user.findUnique({
      where: { userCognitoId: cognitoId },
      include: {
        location: true,
      },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json(user);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Failed to check user.", error: error.message });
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
    res
      .status(500)
      .json({ message: "Failed to fetch user.", error: error.message });
  }
};

// Update user
export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, role, phoneNumber, abhaId, age, locationId } = req.body;

  if (!id) {
    return res.status(400).json({ message: "User ID is required." });
  }

  if (
    !name &&
    !email &&
    !role &&
    !phoneNumber &&
    !abhaId &&
    !age &&
    !locationId
  ) {
    return res
      .status(400)
      .json({ message: "At least one field to update is required." });
  }

  try {
    const updatedUser = await prisma.user.update({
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
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Failed to update user.", error: error.message });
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
    res
      .status(500)
      .json({ message: "Failed to delete user.", error: error.message });
  }
};
