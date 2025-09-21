import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

import axios from "axios";
const prisma = new PrismaClient();

// export const getWaterQualityReports = async (req: Request, res: Response) => {
//   try {
//     const reports = await prisma.waterQualityReport.findMany();
//     res.status(200).json(reports);
//   } catch (error) {
//     console.error("Error fetching water quality reports:", error);
//     res.status(500).json({ error: "Error fetching " });
//   }
// };

// export const getWaterQualityReportsByUser = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const { userId } = req.params;
//     const reports = await prisma.waterQualityReport.findMany({
//       where: { userId: Number(userId) },
//     });
//     res.status(200).json(reports);
//   } catch (error) {
//     console.error("Error fetching water quality reports by user:", error);
//     res
//       .status(500)
//       .json({ error: "Error fetching water quality reports by user" });
//   }
// };

// export const createWaterQualityReport = async (req: Request, res: Response) => {
//   try {
//     const {
//       userId,
//       pHlevel,
//       hardness,
//       tds,
//       chloramines,
//       sulfdates,
//       conductivity,
//       organicCarbon,
//       trihalomethanes,
//       turbidity,
//       deviceId,
//     } = req.body;

//     // Validate required fields
//     if (
//       !userId ||
//       pHlevel === undefined ||
//       hardness === undefined ||
//       tds === undefined ||
//       chloramines === undefined ||
//       sulfdates === undefined ||
//       conductivity === undefined ||
//       organicCarbon === undefined ||
//       trihalomethanes === undefined ||
//       turbidity === undefined ||
//       deviceId === undefined
//     ) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     // predict water quality here using ML model
//     const qualityPred = await axios.post(
//       "http://fastapi:8000/predictWaterQuality",
//       {
//         pHlevel,
//         hardness,
//         tds,
//         chloramines,
//         sulfdates,
//         conductivity,
//         organicCarbon,
//         trihalomethanes,
//         turbidity,
//       }
//     );

//     const qualityPrediction = qualityPred.data; // Extract the prediction value

//     //fetch user
//     const user = await prisma.user.findUnique({
//       where: { userCognitoId: userId },
//       include: { location: true },
//     });

//     if (!user || !user.location) {
//       return res.status(404).json({ error: "User or user location not found" });
//     }

//     //create water quality report
//     console.log("Creating water quality report...");
//     let newReport;
//     try {
//       newReport = await prisma.waterQualityReport.create({
//         data: {
//           userId: Number(userId),
//           locationId: user?.location?.id ,
//           pHlevel,
//           qualityPred: qualityPrediction,
//           hardness,
//           tds,
//           chloramines,
//           suflates: sulfdates,
//           conductivity,
//           organicCarbon,
//           deviceId,
//           trihalomethanes,
//           turbidity,
//         },
//         include: {
//           location: true,
//           user: true,
//         },
//       });
//       console.log("Water quality report created successfully:", newReport);
//     } catch (reportError: any) {
//       console.error("Water quality report creation error:", reportError);
//       throw new Error(
//         `Failed to create water quality report: ${reportError.message}`
//       );
//     }

//     res.status(201).json(newReport);
//   } catch (error) {
//     console.error("Error creating water quality report:", error);
//     res.status(500).json({ error: "Error creating water quality report" });
//   }
// };
