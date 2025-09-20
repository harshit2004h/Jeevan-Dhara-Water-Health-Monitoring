import { Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import axios from "axios";

const prisma = new PrismaClient();

// Create user
export const createUser = async (req: Request, res: Response) => {
  const {
    userCognitoId,
    name,
    email,
    role,
    phoneNumber,
    address,
    city,
    state,
    postalCode,
  } = req.body;

  if (
    !userCognitoId ||
    !name ||
    !email ||
    !role ||
    !phoneNumber ||
    !address ||
    !city ||
    !state ||
    !postalCode
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const country = "India";

  // Geocoding - Method 1: Combined query
  const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
    {
      q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
      format: "json",
      limit: "1",
      addressdetails: "1",
    }
  ).toString()}`;

  // Method 2: Structured query (alternative approach)
  const geocodingUrl2 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
    {
      street: address,
      city: city,
      state: state,
      country: country,
      postalcode: postalCode,
      format: "json",
      limit: "5",
      addressdetails: "1",
    }
  ).toString()}`;

  console.log("Starting geocoding...");
  let geocodingResponse = await axios.get(geocodingUrl1, {
    headers: {
      "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
      "Accept-Language": "en",
    },
  });

  if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
    console.log("Trying structured query...");
    geocodingResponse = await axios.get(geocodingUrl2, {
      headers: {
        "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });
  }

  if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
    console.log("Trying city-level geocoding...");
    const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
      {
        q: `${city}, ${state}, ${country}`,
        format: "json",
        limit: "1",
      }
    ).toString()}`;

    geocodingResponse = await axios.get(fallbackUrl, {
      headers: {
        "User-Agent": "RealEstateRental (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });
  }

  const result = geocodingResponse.data[0];

  if (!result || !result.lon || !result.lat) {
    throw new Error(
      `Geocoding failed for address: ${address}, ${city}, ${state}`
    );
  }

  const longitude = parseFloat(result.lon);
  const latitude = parseFloat(result.lat);

  console.log(`Geocoded coordinates: ${latitude}, ${longitude}`);
  console.log(`Display name: ${result.display_name}`);

  // Basic coordinate validation
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    throw new Error("Invalid coordinates returned from geocoding service");
  }

  // Create location with better error handling
  console.log("Creating location...");
  let location;
  try {
    const locationResult = await prisma.$queryRaw<any[]>`
        INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates)
        VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326))
        RETURNING id, address, city, state, country, "postalCode";
      `;
    location = locationResult[0];
    console.log("Location created successfully:", location);
  } catch (locationError: any) {
    console.error("Location creation error:", locationError);
    throw new Error(`Failed to create location: ${locationError.message}`);
  }

  try {
    console.log("Creating user...");
    const newUser = await prisma.user.create({
      data: {
        userCognitoId,
        name,
        email,
        role,
        age: 25,
        phone: phoneNumber, // Note: Prisma schema uses 'phone', not 'phoneNumber'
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
    const { latitude, longitude } = req.query;
    let whereConditions: Prisma.Sql[] = [];

    if (latitude && longitude) {
      const lat = parseFloat(latitude as string);
      const lng = parseFloat(longitude as string);
      const radiusInKilometers = 1000;
      const degrees = radiusInKilometers / 111; // Converts kilometers to degrees

      whereConditions.push(
        Prisma.sql`ST_DWithin(
          l.coordinates::geometry,
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326),
          ${degrees}
        )`
      );
    }

    const completeQuery = Prisma.sql`
      SELECT 
        u.*,
        json_build_object(
          'id', l.id,
          'address', l.address,
          'city', l.city,
          'state', l.state,
          'country', l.country,
          'postalCode', l."postalCode",
          'coordinates', json_build_object(
            'longitude', ST_X(l."coordinates"::geometry),
            'latitude', ST_Y(l."coordinates"::geometry)
          )
        ) as location
      FROM "User" u
      JOIN "Location" l ON u."locationId" = l.id
      ${
        whereConditions.length > 0
          ? Prisma.sql`WHERE ${Prisma.join(whereConditions, " AND ")}`
          : Prisma.empty
      }
    `;

    const users = await prisma.$queryRaw(completeQuery);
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
  const { cognitoId } = req.params;
  if (!cognitoId) {
    return res.status(400).json({ message: "User ID is required." });
  }
  try {
    const user = await prisma.user.findUnique({
      where: { userCognitoId: cognitoId },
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
        locationId,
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
