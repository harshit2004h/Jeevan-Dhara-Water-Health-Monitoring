import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { AuthMiddleware } from "./middlewares/authMiddleware";

/*ROUTE IMPORTS*/
import waterQualityReportRoutes from "./routes/waterQualityReportRoutes";
import alertRoutes from "./routes/alertRoutes";
import healthReportRoutes from "./routes/healthReportRoutes";
import adminRoutes from "./routes/adminRoutes";
import communityUserRoutes from "./routes/communityUserRoutes";
import healthOfficialRoutes from "./routes/healthOfficialRoutes";
import volunteerRoutes from "./routes/volunteerRoutes";
import locationClusterRoutes from "./routes/locationClusterRoutes";
import tasksRoutes from "./routes/tasksRoutes";

/*CONFIGURATION*/
dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());

/*ROUTES*/
app.get("/", (req, res) => {
  res.send("This is home route");
});

// API Routes
app.use("/api/water-quality-reports", waterQualityReportRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/health-reports", healthReportRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/communityUser", communityUserRoutes);
app.use("/api/healthOfficial", healthOfficialRoutes);
app.use("/api/volunteer", volunteerRoutes);
app.use("/api/locationCluster", locationClusterRoutes);
app.use("/api/tasks", tasksRoutes);

/*SERVER*/
const PORT = Number(process.env.PORT) || 3002;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
