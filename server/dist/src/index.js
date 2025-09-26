"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
/*ROUTE IMPORTS*/
const waterQualityReportRoutes_1 = __importDefault(require("./routes/waterQualityReportRoutes"));
const alertRoutes_1 = __importDefault(require("./routes/alertRoutes"));
const healthReportRoutes_1 = __importDefault(require("./routes/healthReportRoutes"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
const communityUserRoutes_1 = __importDefault(require("./routes/communityUserRoutes"));
const healthOfficialRoutes_1 = __importDefault(require("./routes/healthOfficialRoutes"));
const volunteerRoutes_1 = __importDefault(require("./routes/volunteerRoutes"));
const locationClusterRoutes_1 = __importDefault(require("./routes/locationClusterRoutes"));
const tasksRoutes_1 = __importDefault(require("./routes/tasksRoutes"));
/*CONFIGURATION*/
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use(helmet_1.default.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use((0, morgan_1.default)("common"));
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: false }));
app.use((0, cors_1.default)());
/*ROUTES*/
app.get("/", (req, res) => {
    res.send("This is home route");
});
// API Routes
app.use("/api/water-quality-reports", waterQualityReportRoutes_1.default);
app.use("/api/alerts", alertRoutes_1.default);
app.use("/api/health-reports", healthReportRoutes_1.default);
app.use("/api/admin", adminRoutes_1.default);
app.use("/api/communityUser", communityUserRoutes_1.default);
app.use("/api/healthOfficial", healthOfficialRoutes_1.default);
app.use("/api/volunteer", volunteerRoutes_1.default);
app.use("/api/locationCluster", locationClusterRoutes_1.default);
app.use("/api/tasks", tasksRoutes_1.default);
/*SERVER*/
const PORT = Number(process.env.PORT) || 3002;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
