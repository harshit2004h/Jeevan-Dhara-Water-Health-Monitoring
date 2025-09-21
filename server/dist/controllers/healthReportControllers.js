"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// export const getHealthReports = async (req: Request, res: Response) => {
//   try {
//     const reports = await prisma.healthReportSelf.findMany();
//     res.status(200).json(reports);
//   } catch (error) {
//     console.error("Error fetching health reports:", error);
//     res.status(500).json({ error: "Error getting Health Report" });
//   }
// };
// export const getHealthReportsByLocation = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const { locationId } = req.params;
//     const reports = await prisma.healthReportSelf.findMany({
//       where: { locationId: Number(locationId) },
//     });
//     res.status(200).json(reports);
//   } catch (error) {
//     console.error("Error fetching health reports by location:", error);
//     res.status(500).json({ error: "Error getting Health Repotts by Location" });
//   }
// };
// export const getHealthReportById = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const report = await prisma.healthReport.findUnique({
//       where: { id: Number(id) },
//     });
//     res.status(200).json(report);
//   } catch (error) {
//     console.error("Error fetching health report by ID:", error);
//     res.status(500).json({ error: "Error getting Health Report by ID" });
//   }
// };
// export const createHealthReport = async (req: Request, res: Response) => {
//   try {
//     const {
//       userId,
//       symptoms,
//       taste,
//       looks,
//       source,
//     } = req.body;
//     //fetch user
//     const user = await prisma.user.findUnique({
//       where: { userCognitoId: userId },
//       include: { location: true },  
//     });
//     if (!user || !user.location) {
//       return res.status(404).json({ error: "User or user location not found" });
//     }
//     // use ml model to predict disease and severity
//     const mlResponse = await axios.post("http://fastapi:8000/predictDisease", {
//       symptoms,
//       taste,
//       looks,
//       source,
//     });
//     const { diseasePred, severity } = mlResponse.data;
//     // create health report
//     console.log("Creating health report...");
//     let newReport;
//     try {
//       newReport = await prisma.healthReport.create({
//         data: {
//           userCognitoId: userId,
//           locationId: user.location.id,
//           symptoms,
//           diseasePred,
//           severity,
//           taste,
//           looks,
//           source,
//         },
//         include: {
//           location: true,
//           user: true,
//         },
//       });
//       console.log("Health report created successfully:", newReport);
//     } catch (reportError: any) {
//       console.error("Health report creation error:", reportError);
//       throw new Error(`Failed to create health report: ${reportError.message}`);
//     }
//     res.status(201).json(newReport);
//   } catch (error) {
//     console.error("Error creating health report:", error);
//     res.status(500).json({ message: "Error creating health report" });
//   }
// };
