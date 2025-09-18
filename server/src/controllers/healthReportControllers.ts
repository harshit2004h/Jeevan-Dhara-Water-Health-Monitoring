import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import axios from "axios";

const prisma = new PrismaClient();

export const getHealthReports = async (req: Request, res: Response) => {
  try {
    const reports = await prisma.healthReport.findMany();
    res.status(200).json(reports);
  } catch (error) {
    console.error("Error fetching health reports:", error);
    res.status(500).json({ error: "Error getting Health Report" });
  }
};

export const getHealthReportsByLocation = async (
  req: Request,
  res: Response
) => {
  try {
    const { locationId } = req.params;
    const reports = await prisma.healthReport.findMany({
      where: { locationId: Number(locationId) },
    });
    res.status(200).json(reports);
  } catch (error) {
    console.error("Error fetching health reports by location:", error);
    res.status(500).json({ error: "Error getting Health Repotts by Location" });
  }
};

export const getHealthReportById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const report = await prisma.healthReport.findUnique({
      where: { id: Number(id) },
    });

    res.status(200).json(report);
  } catch (error) {
    console.error("Error fetching health report by ID:", error);
    res.status(500).json({ error: "Error getting Health Report by ID" });
  }
};

export const createHealthReport = async (req: Request, res: Response) => {
  try {
    const {
      userId,
      address,
      state,
      city,
      latitude,
      longitude,
      symptopms,
      taste,
      looks,
      source,
    } = req.body;

    // use ml model to predict disease and severity
    const mlResponse = await axios.post("http://fastapi:8000/predictDisease", {
      symptopms,
      taste,
      looks,
      source,
    });
    const { diseasePred, severity } = mlResponse.data;

    // create location
    console.log("Creating location...");
    let location;
    try {
      const locationResult = await prisma.$queryRaw<any[]>`
        INSERT INTO "Location" (address, city, state, country, coordinates)
        VALUES (${address}, ${city}, ${state}, "India", 
                ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326))
        RETURNING id, address, city, state, country,;
      `;
      location = locationResult[0];
      console.log("Location created successfully:", location);
    } catch (locationError: any) {
      console.error("Location creation error:", locationError);
      throw new Error(`Failed to create location: ${locationError.message}`);
    }

    // create health report
    console.log("Creating health report...");
    let newReport;
    try {
      newReport = await prisma.healthReport.create({
        data: {
          userCognitoId: Number(userId),
          locationId: location.id,
          symptopms,
          diseasePred,
          severity,
          taste,
          looks,
          source,
        },
        include: {
          location: true,
          users: true,
        },
      });
      console.log("Health report created successfully:", newReport);
    } catch (reportError: any) {
      console.error("Health report creation error:", reportError);
      throw new Error(`Failed to create health report: ${reportError.message}`);
    }

    res.status(201).json(newReport);
  } catch (error) {
    console.error("Error creating health report:", error);
    res.status(500).json({ message: "Error creating health report" });
  }
};
