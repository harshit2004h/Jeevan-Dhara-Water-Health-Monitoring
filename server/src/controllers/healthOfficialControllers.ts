import { Request, Response } from "express";
import {
  Prisma,
  PrismaClient,
  Disease,
  TaskType,
  TaskPriority,
} from "@prisma/client";
import axios from "axios";
import { getConstituencyByCoordinates } from "../services/constituencyService";

const prisma = new PrismaClient();

export const createHealthOfficial = async (req: Request, res: Response) => {
  try {
    const {
      cognitoId,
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
      !cognitoId ||
      !name ||
      !email ||
      !phoneNumber ||
      !role ||
      !address ||
      !city ||
      !state ||
      !postalCode
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }
    // Check if user with same email or cognitoId already exists
    const existingUser = await prisma.healthOfficial.findFirst({
      where: {
        OR: [{ email: email }, { cognitoId: cognitoId }],
      },
    });

    if (existingUser) {
      return res.status(409).json({
        message:
          "Health Official with same email or cognito ID already exists.",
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
        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
      console.log("Trying structured query...");
      geocodingResponse = await axios.get(geocodingUrl2, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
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
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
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
    if (
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new Error("Invalid coordinates returned from geocoding service");
    }

    //Get cluster
    const clusterDetails = getConstituencyByCoordinates(latitude, longitude);
    console.log("Cluster details:", clusterDetails);

    //search for LocationCluster in db and link with location
    let locationCluster = null;
    if (clusterDetails && clusterDetails.constituency) {
      locationCluster = await prisma.locationCluster.findFirst({
        where: { name: clusterDetails.constituency },
      });
    }

    if (!locationCluster) {
      throw new Error(
        `No location cluster found for constituency: ${
          clusterDetails?.constituency || "unknown"
        }. Please ensure a valid cluster exists.`
      );
    }

    // Create location with better error handling
    console.log("Creating location...");
    let location;
    try {
      const clusterId = locationCluster.id;
      const locationResult = await prisma.$queryRaw<any[]>`
            INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
            VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326),  NOW(), NOW())
            RETURNING id, address, city, state, country, "postalCode";
            `;
      location = locationResult[0];
      console.log("Location created successfully:", location);
      const newCount = locationCluster.count + 1;

      // Update cluster count if applicable
      if (locationCluster) {
        await prisma.locationCluster.update({
          where: { id: locationCluster.id },
          data: { count: newCount },
        });
        console.log(
          `Updated cluster ${locationCluster.name} count to ${newCount}`
        );
      }
    } catch (locationError: any) {
      console.error("Location creation error:", locationError);
      throw new Error(`Failed to create location: ${locationError.message}`);
    }

    // Create new health official
    const newHealthOfficial = await prisma.healthOfficial.create({
      data: {
        cognitoId: cognitoId,
        name,
        email,
        phone: phoneNumber,
        role,
        clusterId: locationCluster.id,
        locationId: location.id,
      },
    });

    res.status(201).json(newHealthOfficial);
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to create health official.",
      error: error.message,
    });
  }
};

export const updateHealthOfficialOnboarding = async (
  req: Request,
  res: Response
) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Health official ID is required." });
    }

    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    const {
      abhaId,
      licenseNumber,
      hospitalName,
      address,
      state,
      city,
      postalCode,
      bedsAvailable,
      specialization,
      doctorsAvailable,
      emergencyContact,
      emergencyWardsAvailable,
    } = req.body;

    // Only validate required fields (address fields are required)
    if (!address || !state || !city || !postalCode) {
      return res.status(400).json({
        message: "Address, state, city, and postal code are required.",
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
        "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
        "Accept-Language": "en",
      },
    });

    if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
      console.log("Trying structured query...");
      geocodingResponse = await axios.get(geocodingUrl2, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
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
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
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
    if (
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new Error("Invalid coordinates returned from geocoding service");
    }

    // Create location with better error handling
    console.log("Creating location...");
    let location;
    try {
      const locationResult = await prisma.$queryRaw<any[]>`
						INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
						VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
								ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
						RETURNING id, address, city, state, country, "postalCode";
			  `;
      location = locationResult[0];
      console.log("Location created successfully:", location);
    } catch (locationError: any) {
      console.error("Location creation error:", locationError);
      throw new Error(`Failed to create location: ${locationError.message}`);
    }

    // Helper function to safely parse integers
    const safeParseInt = (value: any): number | undefined => {
      if (!value || value === "") return undefined;
      const parsed = parseInt(value);
      return isNaN(parsed) ? undefined : parsed;
    };

    const updatedHealthOfficial = await prisma.healthOfficial.update({
      where: { cognitoId: String(cognitoId) },
      data: {
        ...(abhaId && { abhaId }),
        ...(licenseNumber && { licenseNumber }),
        ...(hospitalName && { hospitalName }),
        ...(safeParseInt(bedsAvailable) !== undefined && {
          bedsAvailable: safeParseInt(bedsAvailable),
        }),
        ...(specialization && { specialization }),
        ...(safeParseInt(doctorsAvailable) !== undefined && {
          doctorsAvailable: safeParseInt(doctorsAvailable),
        }),
        ...(emergencyContact && { emergencyContact }),
        ...(safeParseInt(emergencyWardsAvailable) !== undefined && {
          emergencyWardsAvailable: safeParseInt(emergencyWardsAvailable),
        }),
        hospitalLocationId: location.id,
      },
    });

    res.status(200).json(updatedHealthOfficial);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to update health official.",
      error: errorMessage,
    });
  }
};

export const getHealthOfficialById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Health official ID is required." });
    }

    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
      include: { location: true, hospitalLocation: true },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    return res.status(200).json(healthOfficial);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch health official.",
      error: errorMessage,
    });
  }
};

export const getHealthOfficialByFilter = async (
  req: Request,
  res: Response
) => {
  try {
    const { latitude, longitude } = req.query;
    if (!latitude || !longitude) {
      return res
        .status(400)
        .json({ message: "Latitude and Longitude are required." });
    }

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
      FROM "HealthOfficial" u
      JOIN "Location" l ON u."locationId" = l.id
      ${
        whereConditions.length > 0
          ? Prisma.sql`WHERE ${Prisma.join(whereConditions, " AND ")}`
          : Prisma.empty
      }
    `;

    const users = await prisma.$queryRaw(completeQuery);
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching health officials by filter:", error);
    res.status(500).json({
      message: "Failed to fetch health officials by filter.",
    });
  }
};

export const deleteHealthOfficialById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;
    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Health official cognito ID is required." });
    }

    // Get health official with cluster info before deletion
    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
      include: {
        cluster: true,
      },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    // Delete the health official (location will be cascade deleted)
    const deletedHealthOfficial = await prisma.healthOfficial.delete({
      where: { cognitoId: String(cognitoId) },
    });

    // Update cluster count
    if (healthOfficial.cluster) {
      await prisma.locationCluster.update({
        where: { id: healthOfficial.clusterId },
        data: { count: Math.max(0, healthOfficial.cluster.count - 1) },
      });
    }

    res.status(200).json({
      message: "Health official deleted successfully.",
      deletedHealthOfficial,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to delete health official.",
      error: errorMessage,
    });
  }
};

export const updateHealthOfficialById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;
    const {
      name,
      email,
      phone,
      age,
      abhaId,
      licenseNumber,
      hospitalName,
      bedsAvailable,
      specialization,
      doctorsAvailable,
      emergencyContact,
      emergencyWardsAvailable,
      hosptialAddress,
      hosptialCity,
      hosptialState,
      hosptialPostalCode,
      address,
      city,
      state,
      postalCode,
    } = req.body;

    if (!cognitoId) {
      return res.status(400).json({ message: "Cognito ID is required." });
    }

    if (
      !name &&
      !email &&
      !phone &&
      !age &&
      !abhaId &&
      !licenseNumber &&
      !hospitalName &&
      !bedsAvailable &&
      !specialization &&
      !doctorsAvailable &&
      !emergencyContact &&
      !emergencyWardsAvailable &&
      !hosptialAddress &&
      !hosptialCity &&
      !hosptialState &&
      !hosptialPostalCode &&
      !address &&
      !city &&
      !state &&
      !postalCode
    ) {
      return res
        .status(400)
        .json({ message: "At least one field to update must be provided." });
    }

    const healthOfficial = await prisma.healthOfficial.findUnique({
      where: { cognitoId: String(cognitoId) },
      include: { cluster: true },
    });

    if (!healthOfficial) {
      return res.status(404).json({ message: "Health official not found." });
    }

    let newLocation = null;
    let newCluster = null;

    // Handle location update if address fields are provided
    if (address || city || state || postalCode) {
      const oldCluster = healthOfficial.cluster;

      const country = "India";

      // Geocoding process (same as in create function)
      const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
        {
          q: `${address}, ${city}, ${state}, ${country}, ${postalCode}`,
          format: "json",
          limit: "1",
          addressdetails: "1",
        }
      ).toString()}`;

      let geocodingResponse = await axios.get(geocodingUrl1, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
          "Accept-Language": "en",
        },
      });

      if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
        const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
          {
            q: `${city}, ${state}, ${country}`,
            format: "json",
            limit: "1",
          }
        ).toString()}`;

        geocodingResponse = await axios.get(fallbackUrl, {
          headers: {
            "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
            "Accept-Language": "en",
          },
        });
      }

      const result = geocodingResponse.data[0];

      if (result && result.lon && result.lat) {
        const longitude = parseFloat(result.lon);
        const latitude = parseFloat(result.lat);

        // Get new cluster details
        const clusterDetails = getConstituencyByCoordinates(
          latitude,
          longitude
        );

        if (clusterDetails && clusterDetails.constituency) {
          newCluster = await prisma.locationCluster.findFirst({
            where: { name: clusterDetails.constituency },
          });
        }

        // Create new location
        const locationResult = await prisma.$queryRaw<any[]>`
          INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
          VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
              ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
          RETURNING id, address, city, state, country, "postalCode";
        `;
        newLocation = locationResult[0];

        // Update cluster counts
        if (oldCluster && newCluster && oldCluster.id !== newCluster.id) {
          // Decrease old cluster count
          await prisma.locationCluster.update({
            where: { id: oldCluster.id },
            data: { count: Math.max(0, oldCluster.count - 1) },
          });

          // Increase new cluster count
          await prisma.locationCluster.update({
            where: { id: newCluster.id },
            data: { count: newCluster.count + 1 },
          });
        }
      }
    }

    // Handle hospital location update if hospital address fields are provided
    let newHospitalLocation = null;
    if (
      hosptialAddress ||
      hosptialCity ||
      hosptialState ||
      hosptialPostalCode
    ) {
      // Delete old hospital location if it exists
      if (healthOfficial.hospitalLocationId) {
        await prisma.location.delete({
          where: { id: healthOfficial.hospitalLocationId },
        });
      }

      const country = "India";

      // Geocoding for hospital location
      const geocodingUrl1 = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
        {
          q: `${hosptialAddress}, ${hosptialCity}, ${hosptialState}, ${country}, ${hosptialPostalCode}`,
          format: "json",
          limit: "1",
          addressdetails: "1",
        }
      ).toString()}`;

      let geocodingResponse = await axios.get(geocodingUrl1, {
        headers: {
          "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
          "Accept-Language": "en",
        },
      });

      if (!geocodingResponse.data || geocodingResponse.data.length === 0) {
        const fallbackUrl = `https://nominatim.openstreetmap.org/search?${new URLSearchParams(
          {
            q: `${hosptialCity}, ${hosptialState}, ${country}`,
            format: "json",
            limit: "1",
          }
        ).toString()}`;

        geocodingResponse = await axios.get(fallbackUrl, {
          headers: {
            "User-Agent": "JeevanDhara (testdesk.personal@gmail.com)",
            "Accept-Language": "en",
          },
        });
      }

      const result = geocodingResponse.data[0];

      if (result && result.lon && result.lat) {
        const longitude = parseFloat(result.lon);
        const latitude = parseFloat(result.lat);

        // Create new hospital location
        const hospitalLocationResult = await prisma.$queryRaw<any[]>`
          INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
          VALUES (${hosptialAddress}, ${hosptialCity}, ${hosptialState}, ${country}, ${hosptialPostalCode}, 
              ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
          RETURNING id, address, city, state, country, "postalCode";
        `;
        newHospitalLocation = hospitalLocationResult[0];
      }
    }

    // Helper function to safely parse integers
    const safeParseInt = (value: any): number | undefined => {
      if (!value || value === "") return undefined;
      const parsed = parseInt(value);
      return isNaN(parsed) ? undefined : parsed;
    };

    const updatedHealthOfficial = await prisma.healthOfficial.update({
      where: { cognitoId: String(cognitoId) },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(phone && { phone: phone }),
        ...(safeParseInt(age) !== undefined && { age: safeParseInt(age) }),
        ...(abhaId && { abhaId }),
        ...(licenseNumber && { licenseNumber }),
        ...(hospitalName && { hospitalName }),
        ...(safeParseInt(bedsAvailable) !== undefined && {
          bedsAvailable: safeParseInt(bedsAvailable),
        }),
        ...(specialization && { specialization }),
        ...(safeParseInt(doctorsAvailable) !== undefined && {
          doctorsAvailable: safeParseInt(doctorsAvailable),
        }),
        ...(emergencyContact && { emergencyContact }),
        ...(safeParseInt(emergencyWardsAvailable) !== undefined && {
          emergencyWardsAvailable: safeParseInt(emergencyWardsAvailable),
        }),
        ...(newLocation && { locationId: newLocation.id }),
        ...(newCluster && { clusterId: newCluster.id }),
        ...(newHospitalLocation && {
          hospitalLocationId: newHospitalLocation.id,
        }),
      },
    });

    res.status(200).json(updatedHealthOfficial);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to update health official.",
      error: errorMessage,
    });
  }
};

export const getUsersByDisease = async (req: Request, res: Response) => {
  try {
    const { disease, clusterId } = req.query;

    if (!disease) {
      return res
        .status(400)
        .json({ message: "Disease parameter is required." });
    }

    // Build where conditions
    let whereConditions: any = {
      diseasePredicted: disease as Disease,
      status: "ACTIVE",
    };

    // If clusterId is provided, filter by cluster
    if (clusterId) {
      const clusterIdNum = parseInt(clusterId as string);
      if (!isNaN(clusterIdNum)) {
        whereConditions = {
          ...whereConditions,
          OR: [
            {
              communityUser: {
                clusterId: clusterIdNum,
              },
            },
            {
              volunteer: {
                clusterId: clusterIdNum,
              },
            },
            {
              healthOfficial: {
                clusterId: clusterIdNum,
              },
            },
          ],
        };
      }
    }

    const healthReports = await prisma.healthReportSelf.findMany({
      where: whereConditions,
      include: {
        communityUser: {
          select: {
            cognitoId: true,
            name: true,
            email: true,
            phone: true,
            age: true,
            role: true,
            location: {
              select: {
                address: true,
                city: true,
                state: true,
              },
            },
          },
        },
        volunteer: {
          select: {
            cognitoId: true,
            name: true,
            email: true,
            phone: true,
            age: true,
            role: true,
            location: {
              select: {
                address: true,
                city: true,
                state: true,
              },
            },
          },
        },
        healthOfficial: {
          select: {
            cognitoId: true,
            name: true,
            email: true,
            phone: true,
            age: true,
            role: true,
            location: {
              select: {
                address: true,
                city: true,
                state: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Extract unique users from reports
    const usersMap = new Map();

    healthReports.forEach((report) => {
      const user =
        report.communityUser || report.volunteer || report.healthOfficial;
      if (user && !usersMap.has(user.cognitoId)) {
        usersMap.set(user.cognitoId, {
          cognitoId: user.cognitoId,
          name: user.name,
          email: user.email,
          phone: user.phone,
          age: user.age,
          role: user.role,
          location: user.location,
          diseasePredicted: report.diseasePredicted,
          severity: report.severity,
          latestReportDate: report.createdAt,
        });
      }
    });

    const users = Array.from(usersMap.values());

    res.status(200).json({
      message: "Users with disease fetched successfully.",
      disease,
      data: users,
      count: users.length,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch users by disease.",
      error: errorMessage,
    });
  }
};

export const fetchHealthOfficialsByClusterId = async (
  req: Request,
  res: Response
) => {
  try {
    const { clusterId } = req.params;

    if (!clusterId) {
      return res.status(400).json({
        message: "Cluster ID parameter is required.",
      });
    }

    const clusterIdNumber = parseInt(clusterId);
    if (isNaN(clusterIdNumber)) {
      return res.status(400).json({
        message: "Cluster ID must be a valid number.",
      });
    }

    const healthOfficials = await prisma.healthOfficial.findMany({
      where: { clusterId: clusterIdNumber },
      include: {
        location: {
          select: {
            id: true,
            address: true,
            city: true,
            state: true,
            country: true,
            postalCode: true,
          },
        },
        hospitalLocation: {
          select: {
            id: true,
            address: true,
            city: true,
            state: true,
            country: true,
            postalCode: true,
          },
        },
        cluster: {
          select: {
            id: true,
            name: true,
            city: true,
            state: true,
          },
        },
      },
    });

    res.status(200).json(healthOfficials);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Error fetching health officials by cluster:", error);
    res.status(500).json({
      message: "Failed to fetch health officials by cluster ID.",
      error: errorMessage,
    });
  }
};

export const getTotalCasesByState = async (req: Request, res: Response) => {
  try {
    const { state } = req.query;

    if (!state) {
      return res.status(400).json({ message: "State parameter is required." });
    }

    // Get all health reports for the state from both self and others reports
    const [selfReports, othersReports] = await Promise.all([
      prisma.healthReportSelf.findMany({
        where: {
          status: "ACTIVE",
          OR: [
            { communityUser: { location: { state: state as string } } },
            { volunteer: { location: { state: state as string } } },
            { healthOfficial: { location: { state: state as string } } },
          ],
        },
        select: {
          diseasePredicted: true,
          severity: true,
          createdAt: true,
        },
      }),
      prisma.healthReportOthers.findMany({
        where: {
          status: "ACTIVE",
          communityUser: { location: { state: state as string } },
        },
        select: {
          diseasePredicted: true,
          severity: true,
          createdAt: true,
        },
      }),
    ]);

    const allReports = [...selfReports, ...othersReports];

    // Group by disease and severity
    const diseaseStats = allReports.reduce((acc: any, report: any) => {
      const disease = report.diseasePredicted;
      const severity = report.severity;

      if (!acc[disease]) {
        acc[disease] = { total: 0, mild: 0, moderate: 0, severe: 0 };
      }

      acc[disease].total++;
      if (typeof severity === "number") {
        if (severity < 0.33) acc[disease].mild++;
        else if (severity < 0.66) acc[disease].moderate++;
        else acc[disease].severe++;
      }

      return acc;
    }, {});

    res.status(200).json({
      message: "Total cases by state fetched successfully.",
      state,
      totalCases: allReports.length,
      diseaseBreakdown: diseaseStats,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch total cases by state.",
      error: errorMessage,
    });
  }
};

export const getTotalCasesByCity = async (req: Request, res: Response) => {
  try {
    const { city, state } = req.query;

    if (!city) {
      return res.status(400).json({ message: "City parameter is required." });
    }

    // Build location filter
    const locationFilter: any = { city: city as string };
    if (state) {
      locationFilter.state = state as string;
    }

    // Get all health reports for the city from both self and others reports
    const [selfReports, othersReports] = await Promise.all([
      prisma.healthReportSelf.findMany({
        where: {
          status: "ACTIVE",
          OR: [
            { communityUser: { location: locationFilter } },
            { volunteer: { location: locationFilter } },
            { healthOfficial: { location: locationFilter } },
          ],
        },
        select: {
          diseasePredicted: true,
          severity: true,
          createdAt: true,
        },
      }),
      prisma.healthReportOthers.findMany({
        where: {
          status: "ACTIVE",
          communityUser: { location: locationFilter },
        },
        select: {
          diseasePredicted: true,
          severity: true,
          createdAt: true,
        },
      }),
    ]);

    const allReports = [...selfReports, ...othersReports];

    // Group by disease and severity
    const diseaseStats = allReports.reduce((acc: any, report: any) => {
      const disease = report.diseasePredicted;
      const severity = report.severity;

      if (!acc[disease]) {
        acc[disease] = { total: 0, mild: 0, moderate: 0, severe: 0 };
      }

      acc[disease].total++;
      if (typeof severity === "number") {
        if (severity < 0.33) acc[disease].mild++;
        else if (severity < 0.66) acc[disease].moderate++;
        else acc[disease].severe++;
      }

      return acc;
    }, {});

    res.status(200).json({
      message: "Total cases by city fetched successfully.",
      city,
      state: state || "all",
      totalCases: allReports.length,
      diseaseBreakdown: diseaseStats,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to fetch total cases by city.",
      error: errorMessage,
    });
  }
};
