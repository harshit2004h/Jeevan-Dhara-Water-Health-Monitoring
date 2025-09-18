import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import axios from "axios";

const prisma = new PrismaClient();

export const getHealthReports = async (req: Request, res: Response) => {
  try {
    const reports = await prisma.healthReport.findMany();
    res.status(200).json(reports);
  } catch (error) {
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
    res.status(500).json({ error: "Error getting Health Report by ID" });
  }
};

export const createHealthReport = async (req: Request, res: Response) => {
  try {
    const { }

    res.status(201).json(newReport);
  } catch (error) {
    console.error("Error creating health report:", error);
    res.status(500).json({ message: "Error creating health report" });
  }
};
