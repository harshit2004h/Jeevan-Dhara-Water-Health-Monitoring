import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import axios from "axios";

const prisma = new PrismaClient();

export const getHealthReports = async (req: Request, res: Response) => {
  try {
    const reports = await prisma.healthReportSelf.findMany();
    res.status(200).json(reports);
  } catch (error) {
    console.error("Error fetching health reports:", error);
    res.status(500).json({ error: "Error getting Health Report" });
  }
};

export const getHealthReportsByUser = async (req: Request, res: Response) => {
  try {
    const { cognitoId } = req.params;
    let reports = await prisma.healthReportSelf.findMany({
      where: {
        communityUserId: cognitoId,
      },
    });

    if (!reports || reports.length === 0) {
      reports = await prisma.healthReportSelf.findMany({
        where: {
          healthOfficialId: cognitoId,
        },
      });
    }

    if (!reports || reports.length === 0) {
      reports = await prisma.healthReportSelf.findMany({
        where: {
          volunteerId: cognitoId,
        },
      });
    }

    res.status(200).json(reports);
  } catch (error) {
    console.error("Error fetching health reports by user:", error);
    res.status(500).json({ error: "Error getting Health Reports by User" });
  }
};

export const getHealthReportById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const report = await prisma.healthReportSelf.findUnique({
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
      cognitoId,
      age,
      gender,
      symptoms,
      symptomsSeverity,
      symptomsDuration,
      symptomsOnset,
      currentMedications,
      chronicConditions,
      additionalNotes,
    } = req.body;

    //find user
    let user = null;

    // Try to find user in CommunityUser table first
    user = await prisma.communityUser.findUnique({
      where: { cognitoId: cognitoId },
      include: { location: true },
    });

    // If not found, try HealthOfficial table
    if (!user) {
      user = await prisma.healthOfficial.findUnique({
        where: { cognitoId: cognitoId },
        include: { location: true },
      });
    }

    // If still not found, try Volunteer table
    if (!user) {
      user = await prisma.volunteer.findUnique({
        where: { cognitoId: cognitoId },
        include: { location: true },
      });
    }

    // If still not found, try Admin table
    if (!user) {
      user = await prisma.admin.findUnique({
        where: { cognitoId: cognitoId },
        include: { location: true },
      });
    }

    if (!user || !user.location) {
      return res.status(404).json({ error: "User or user location not found" });
    }

    // use ml model to predict disease and severity
    // const mlResponse = await axios.post("http://fastapi:8000/predictDisease", {
    //   age,
    //   gender,
    //   symptoms,
    //   symptomsSeverity,
    //   symptomsDuration,
    //   symptomsOnset,
    // });
    // const { diseasePredicted, severity } = mlResponse.data;
    const { diseasePredicted, severity } = { diseasePredicted: "CHOLERA", severity: 0.9 };

    // create health report
    console.log("Creating health report...");
    let newReport;
    try {
      // Determine user type and set appropriate field
      let reportData: any = {
        symptoms,
        diseasePredicted,
        severity,
        symptomsSeverity,
        symptomsDuration,
        symptomsOnset,
        currentMedication: currentMedications,
        cronicConditions: chronicConditions ? [chronicConditions] : [],
        additionalNotes,
        status: "ACTIVE",
        userType: user.role,
        age, 
        gender
      };

      // Set the appropriate user ID field based on user type
      if (user.role === "COMMUNITY_USER") {
        reportData.communityUserId = cognitoId;
      } else if (user.role === "HEALTH_OFFICIAL") {
        reportData.healthOfficialId = cognitoId;
      } else if (user.role === "VOLUNTEER") {
        reportData.volunteerId = cognitoId;
      }

      newReport = await prisma.healthReportSelf.create({
        data: reportData,
        include: {
          communityUser: true,
          healthOfficial: true,
          volunteer: true,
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
