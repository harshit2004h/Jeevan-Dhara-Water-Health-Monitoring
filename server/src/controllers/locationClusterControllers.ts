import { Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getLocationClustersByFilter = async (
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
      const radiusInKilometers = 50;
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
          FROM "LocationClusters" u
          JOIN "Location" l ON u."locationId" = l.id
          ${
            whereConditions.length > 0
              ? Prisma.sql`WHERE ${Prisma.join(whereConditions, " AND ")}`
              : Prisma.empty
          }
        `;

    const locationClusters = await prisma.$queryRaw(completeQuery);
    res.status(200).json(locationClusters);
  } catch (error) {
    console.error("Error fetching location clusters by filter:", error);
    res.status(500).json({
      message: "Failed to fetch location clusters by filter.",
    });
  }
};
