"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const twilio_1 = __importDefault(require("twilio"));
const prisma = new client_1.PrismaClient();
const twilioClient = (0, twilio_1.default)(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
// export const getPhoneNumbersFromCluster = async (req: Request, res: Response) => {
//   const { clusterId } = req.body;
//   try {
//     const usersToAlert = await prisma.user.findMany({
//       where: {
//         location: {
//           clusterId: parseInt(clusterId),
//         },
//       },
//       select: {
//         id: true,
//         name: true,
//         phone: true,
//       },
//     });
//     res.status(200).json(usersToAlert);
//   } catch (error: any) {
//     res.status(500).json({ message: "Failed to fetch phone numbers.", error: error.message });
//   }
// };
// // BROADCASTS SMS MESSAGES
// export const broadcastSmsToCluster = async (req: Request, res: Response) => {
//   const { clusterId}: { clusterId: number} = req.body;
//   if (!clusterId) {
//     return res.status(400).json({ message: "clusterId are required." });
//   }
//   try {
//     const usersToAlert = await prisma.user.findMany({
//       where: {
//         location: { clusterId: clusterId },
//       },
//     });
//     if (usersToAlert.length === 0) {
//       return res.status(200).json({ success: true, message: "No users found for this cluster." });
//     }
//     const newAlert = await prisma.alert.create({
//       data: {
//         message: "CRITICAL Health Alert: Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately.",
//         severity: "CRITICAL",
//         clusterId,
//         notifiedUsers: {
//           connect: usersToAlert.map((user: { id: number }) => ({ id: user.id })),
//         },
//       },
//     });
//     for (const user of usersToAlert) {
//       try {
//         await twilioClient.messages.create({
//           body: 'CRITICAL Health Alert:Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately. - Health Authority',
//           from: process.env.TWILIO_PHONE_NUMBER!,
//           to: user.phone,
//         });
//       } catch (error: any) {
//         console.error(`Failed to send SMS to user ${user.id}: ${error.message}`);
//       }
//     }
//     res.status(200).json({ success: true, message: `SMS broadcast initiated for ${usersToAlert.length} users.` });
//   } catch (error: any) {
//     res.status(500).json({ success: false, error: "SMS broadcast failed." });
//   }
// };
// // BROADCASTS PHONE CALLS
// export const broadcastCallsToCluster = async (req: Request, res: Response) => {
//   const { clusterId }: { clusterId: number } = req.body;
//   if (!clusterId) {
//     return res.status(400).json({ message: "clusterId are required." });
//   }
//   try {
//     const usersToAlert = await prisma.user.findMany({
//       where: {
//         location: { clusterId: clusterId },
//       },
//     });
//     if (usersToAlert.length === 0) {
//         return res.status(200).json({ success: true, message: "No users found for this cluster." });
//     }
//     const newAlert = await prisma.alert.create({
//       data: {
//         message: "CRITICAL Health Alert: Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately.",
//         severity: "CRITICAL",
//         clusterId,
//         notifiedUsers: {
//           connect: usersToAlert.map((user: { id: number }) => ({ id: user.id })),
//         },
//       },
//     });
//     for (const user of usersToAlert) {
//         try {
//             await twilioClient.calls.create({
//                 twiml: `<Response>
//                               <Say language="hi-IN">
//                                     CRITICAL Health Alert:Chances of water-borne disease outbreak in your area. Boil all drinking water. If you have diarrhea or vomiting, visit the nearest health center immediately. - Health Authority
//                               </Say>
//                         </Response>`,
//                 from: process.env.TWILIO_PHONE_NUMBER!,
//                 to: user.phone,
//             });
//         } catch (error: any) {
//             console.error(`Failed to call user ${user.id}: ${error.message}`);
//         }
//     }
//     res.status(200).json({ success: true, message: `Call broadcast initiated for ${usersToAlert.length} users.` });
//   } catch (error: any) {
//     res.status(500).json({ success: false, error: "Call broadcast failed." });
//   }
// };
