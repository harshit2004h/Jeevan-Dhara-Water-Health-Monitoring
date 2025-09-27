import { Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import axios from "axios";
import { getConstituencyByCoordinates } from "../services/constituencyService";
const prisma = new PrismaClient();

export const createCommunityUser = async (req: Request, res: Response) => {
  try {
    const {
      name,
      email,
      cognitoId,
      role,
      phoneNumber,
      address,
      city,
      state,
      postalCode,
    } = req.body;

    if (
      !name ||
      !email ||
      !cognitoId ||
      !role ||
      !phoneNumber ||
      !address ||
      !city ||
      !state ||
      !postalCode
    ) {
      return res
        .status(400)
        .json({ message: "Name, email, cognitoId and role are required." });
    }

    // Check if user already exists
    const existingUser = await prisma.communityUser.findFirst({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(409).json({
        message:
          "Community User with same email or phone number already exists.",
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
								ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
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

    const newUser = await prisma.communityUser.create({
      data: {
        name,
        email,
        phone: phoneNumber,
        cognitoId: cognitoId,
        role,
        clusterId: locationCluster.id,
        locationId: location.id,
      },
    });

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create community user.",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

export const getCommunityUserById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Community user Cognito ID is required." });
    }

    const communityUser = await prisma.communityUser.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!communityUser) {
      return res.status(404).json({ message: "Community user not found." });
    }

    res.status(200).json(communityUser);
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to fetch community user.",
      error: error.message,
    });
  }
};

export const getCommunityUserByFilter = async (req: Request, res: Response) => {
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
      FROM "CommunityUser" u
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
    console.error("Error fetching community users by filter:", error);
    res.status(500).json({
      message: "Failed to fetch community users by filter.",
    });
  }
};

export const deleteCommunityUserById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Community user cognitoId is required." });
    }

    const communityUser = await prisma.communityUser.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!communityUser) {
      return res.status(404).json({ message: "Community user not found." });
    }

    const clusterId = communityUser?.clusterId;

    // Decrease cluster count
    if (clusterId) {
      const locationCluster = await prisma.locationCluster.findUnique({
        where: { id: clusterId },
      });
      if (locationCluster) {
        const newCount = Math.max(0, locationCluster.count - 1);
        await prisma.locationCluster.update({
          where: { id: clusterId },
          data: { count: newCount },
        });
      }
    }

    const deletedCommunityUser = await prisma.communityUser.delete({
      where: { cognitoId: String(cognitoId) },
    });

    return res.status(200).json({
      message: "Community user deleted successfully.",
      deletedCommunityUser,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to delete community user.",
      error: errorMessage,
    });
  }
};

export const updateCommunityUserById = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;

    if (!cognitoId) {
      return res
        .status(400)
        .json({ message: "Community user cognitoId is required." });
    }

    const { name, email, phone, age, address, state, city, postalCode } =
      req.body;

    if (
      !name &&
      !email &&
      !phone &&
      !age &&
      !address &&
      !city &&
      !state &&
      !postalCode
    ) {
      return res
        .status(400)
        .json({ message: "At least one field to update must be provided." });
    }

    const communityUser = await prisma.communityUser.findUnique({
      where: { cognitoId: String(cognitoId) },
    });

    if (!communityUser) {
      return res.status(404).json({ message: "Community user not found." });
    }

    let location;
    if (address || city || state || postalCode) {
      // delete old location
      if (communityUser.locationId) {
        await prisma.location.delete({
          where: { id: communityUser.locationId },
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
      try {
        const locationResult = await prisma.$queryRaw<any[]>`
                INSERT INTO "Location" (address, city, state, country, "postalCode", coordinates, "createdAt", "updatedAt")
                VALUES (${address}, ${city}, ${state}, ${country}, ${postalCode}, 
                    ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326), NOW(), NOW())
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
    }

    const updatedCommunityUser = await prisma.communityUser.update({
      where: { cognitoId: String(cognitoId) },
      data: {
        name: name || communityUser.name,
        email: email || communityUser.email,
        phone: phone || communityUser.phone,
        locationId: location ? location.id : communityUser.locationId,
        age: age || communityUser.age,
      },
    });

    return res.status(200).json(updatedCommunityUser);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({
      message: "Failed to update community user.",
      error: errorMessage,
    });
  }
};

export const getAreaStatus = async (req: Request, res: Response) => {
  try {
    const { clusterId } = req.params;

    if (!clusterId) {
      return res.status(400).json({ message: "Cluster ID is required." });
    }

    // Get active health report count in cluster with date within 7 days from today
    // Combining both self reports and reports about others
    const activeReportCountResult = await prisma.$queryRaw<any[]>`
      SELECT 
        (COALESCE(self_reports.count, 0) + COALESCE(other_reports.count, 0)) as "activeReportCount"
      FROM (
        SELECT COUNT(*) as count
        FROM "HealthReportSelf" hrs
        JOIN "CommunityUser" cu ON hrs."communityUserId" = cu."cognitoId"
        WHERE cu."clusterId" = ${parseInt(clusterId, 10)}
        AND hrs."createdAt" >= NOW() - INTERVAL '7 days'
        AND hrs.status = 'ACTIVE'
      ) self_reports
      FULL OUTER JOIN (
        SELECT COUNT(*) as count
        FROM "HealthReportOthers" hro
        JOIN "CommunityUser" cu ON hro."communityUserId" = cu."cognitoId"
        WHERE cu."clusterId" = ${parseInt(clusterId, 10)}
        AND hro."createdAt" >= NOW() - INTERVAL '7 days'
        AND hro.status = 'ACTIVE'
      ) other_reports ON true;
    `;
    const activeReportCount = parseInt(
      activeReportCountResult[0]?.activeReportCount || "0",
      10
    );

    // Get cluster details
    const cluster = await prisma.locationCluster.findUnique({
      where: { id: parseInt(clusterId, 10) },
    });

    if (!cluster) {
      return res.status(404).json({ message: "Cluster not found." });
    }

    const threshold = Math.ceil(cluster.count * 0.02); //HIGH
    const threshold2 = Math.ceil(cluster.count * 0.01); //MEDIUM
    let healthRisk = "LOW";

    // Get high severity reports count (combining both self and other reports)
    const highSeverityReportsResult = await prisma.$queryRaw<any[]>`
      SELECT 
        (COALESCE(self_reports.count, 0) + COALESCE(other_reports.count, 0)) as "highSeverityCount"
      FROM (
        SELECT COUNT(*) as count
        FROM "HealthReportSelf" hrs
        JOIN "CommunityUser" cu ON hrs."communityUserId" = cu."cognitoId"
        WHERE cu."clusterId" = ${parseInt(clusterId, 10)}
        AND hrs."createdAt" >= NOW() - INTERVAL '7 days'
        AND hrs.severity > 0.65
      ) self_reports
      FULL OUTER JOIN (
        SELECT COUNT(*) as count
        FROM "HealthReportOthers" hro
        JOIN "CommunityUser" cu ON hro."communityUserId" = cu."cognitoId"
        WHERE cu."clusterId" = ${parseInt(clusterId, 10)}
        AND hro."createdAt" >= NOW() - INTERVAL '7 days'
        AND hro.severity > 0.65
      ) other_reports ON true;
    `;
    const highSeverityCount = parseInt(
      highSeverityReportsResult[0]?.highSeverityCount || "0",
      10
    );

    // Determine health risk level
    if (highSeverityCount >= threshold) {
      healthRisk = "HIGH";
    } else if (highSeverityCount >= threshold2) {
      healthRisk = "MEDIUM";
    }

    // Get water quality status based on recent water quality reports
    const recentWaterQualityResult = await prisma.$queryRaw<any[]>`
      SELECT AVG(wqr."qualityPredicted") as "avgQualityScore", COUNT(*) as "reportCount"
      FROM "WaterQualityReport" wqr
      WHERE wqr."clusterId" = ${parseInt(clusterId, 10)}
      AND wqr."createdAt" >= NOW() - INTERVAL '7 days';
    `;
    const avgQualityScore = parseFloat(
      recentWaterQualityResult[0]?.avgQualityScore || "0"
    );
    const reportCount = parseInt(
      recentWaterQualityResult[0]?.reportCount || "0"
    );

    let waterQuality = "GOOD";
    // Only classify if there are reports, otherwise default to GOOD
    if (reportCount > 0) {
      console.log(
        `Cluster ${clusterId} - Found ${reportCount} reports with avgQualityScore: ${avgQualityScore}`
      );
      // avgQualityScore is already between 0 and 1, so we compare directly
      if (avgQualityScore < 0.5) {
        waterQuality = "POOR";
      } else if (avgQualityScore < 0.7) {
        waterQuality = "MODERATE";
      }
      console.log(
        `Cluster ${clusterId} - Water quality determined as: ${waterQuality}`
      );
    } else {
      console.log(
        `Cluster ${clusterId} - No recent water quality reports, defaulting to GOOD`
      );
    }

    // Get last updated time from both health reports and water quality reports
    const lastUpdatedResult = await prisma.$queryRaw<any[]>`
      SELECT MAX(latest_update) as "lastUpdated"
      FROM (
        SELECT MAX(hrs."updatedAt") as latest_update
        FROM "HealthReportSelf" hrs
        JOIN "CommunityUser" cu ON hrs."communityUserId" = cu."cognitoId"
        WHERE cu."clusterId" = ${parseInt(clusterId, 10)}
        UNION ALL
        SELECT MAX(hro."updatedAt") as latest_update
        FROM "HealthReportOthers" hro
        JOIN "CommunityUser" cu ON hro."communityUserId" = cu."cognitoId"
        WHERE cu."clusterId" = ${parseInt(clusterId, 10)}
        UNION ALL
        SELECT MAX(wqr."createdAt") as latest_update
        FROM "WaterQualityReport" wqr
        WHERE wqr."clusterId" = ${parseInt(clusterId, 10)}
      ) all_updates;
    `;
    const lastUpdated = lastUpdatedResult[0]?.lastUpdated || new Date();

    const areaStatus = {
      clusterId: parseInt(clusterId, 10),
      clusterName: cluster.name,
      waterQuality,
      healthRisk,
      activeReports: activeReportCount,
      totalPopulation: cluster.count,
      lastUpdated,
    };

    res.status(200).json(areaStatus);
  } catch (error) {
    console.error("Error fetching area status:", error);
    res.status(500).json({
      message: "Failed to fetch area status.",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};
