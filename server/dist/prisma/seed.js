"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const prisma = new client_1.PrismaClient();
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
function toPascalCase(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
function toCamelCase(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}
function transformDataForModel(data, modelName) {
    // Create a deep copy to avoid modifying the original data
    const transformedData = JSON.parse(JSON.stringify(data));
    // Apply model-specific transformations
    if (modelName === "WaterQualityReport") {
        // Convert qualityPredicted from string to number if needed
        if (typeof transformedData.qualityPredicted === "string") {
            transformedData.qualityPredicted = parseFloat(transformedData.qualityPredicted);
        }
        // Convert other numeric fields from strings if needed
        const numericFields = [
            "turbidity",
            "phLevel",
            "hardness",
            "tds",
            "chloramines",
            "sulfates",
            "conductivity",
            "organicCarbon",
            "trihalomethanes",
        ];
        numericFields.forEach((field) => {
            if (typeof transformedData[field] === "string") {
                transformedData[field] = parseFloat(transformedData[field]);
            }
        });
    }
    if (modelName === "HealthReportSelf" || modelName === "HealthReportOthers") {
        // Convert severity from string to number if needed
        if (typeof transformedData.severity === "string") {
            transformedData.severity = parseFloat(transformedData.severity);
        }
    }
    return transformedData;
}
function insertLocationData(locations) {
    return __awaiter(this, void 0, void 0, function* () {
        for (const location of locations) {
            const { id, country, city, state, address, postalCode, coordinates } = location;
            const now = new Date().toISOString();
            try {
                yield prisma.$executeRaw(client_1.Prisma.raw(`
          INSERT INTO "Location" ("id", "country", "city", "state", "address", "postalCode", "coordinates", "createdAt", "updatedAt") 
          VALUES (${id}, '${country}', '${city}', '${state}', '${address}', '${postalCode}', ${coordinates}, '${now}', '${now}');
        `));
                console.log(`Inserted location for ${city}`);
            }
            catch (error) {
                console.error(`Error inserting location for ${city}:`, error);
            }
        }
    });
}
function insertLocationClusterData(clusters) {
    return __awaiter(this, void 0, void 0, function* () {
        for (const cluster of clusters) {
            const { id, name, description, coordinates, createdAt, updatedAt, count, affected, city, state, } = cluster;
            try {
                yield prisma.$executeRaw(client_1.Prisma.raw(`
          INSERT INTO "LocationCluster" ("id", "name", "description", "coordinates", "createdAt", "updatedAt", "count", "affected", "city", "state") 
          VALUES (${id}, '${name}', '${description}', ${coordinates}, '${createdAt}', '${updatedAt}', ${count}, ${affected}, '${city}', '${state}');
        `));
                console.log(`Inserted location cluster: ${name}`);
            }
            catch (error) {
                console.error(`Error inserting location cluster ${name}:`, error);
            }
        }
    });
}
function resetSequence(modelName, modelNameCamel) {
    return __awaiter(this, void 0, void 0, function* () {
        const quotedModelName = `"${modelName}"`;
        const model = prisma[modelNameCamel];
        if (!model) {
            console.log(`Model ${modelNameCamel} not found for sequence reset, skipping...`);
            return;
        }
        const maxIdResult = yield model.findMany({
            select: { id: true },
            orderBy: { id: "desc" },
            take: 1,
        });
        if (maxIdResult.length === 0) {
            console.log(`No records found in ${modelName}, skipping sequence reset`);
            return;
        }
        const nextId = maxIdResult[0].id + 1;
        yield prisma.$executeRaw(client_1.Prisma.raw(`
    SELECT setval(pg_get_serial_sequence('${quotedModelName}', 'id'), coalesce(max(id)+1, ${nextId}), false) FROM ${quotedModelName};
  `));
        console.log(`Reset sequence for ${modelName} to ${nextId}`);
    });
}
function deleteAllData(orderedFileNames) {
    return __awaiter(this, void 0, void 0, function* () {
        const getModelNames = (fileName) => {
            const baseName = path_1.default.basename(fileName, path_1.default.extname(fileName));
            // Handle special cases for model names
            switch (baseName) {
                case "healthReportsSelf":
                    return { pascal: "HealthReportSelf", camel: "healthReportSelf" };
                case "healthReportsOthers":
                    return { pascal: "HealthReportOthers", camel: "healthReportOthers" };
                case "locations":
                    return { pascal: "Location", camel: "location" };
                case "locationCluster":
                    return { pascal: "LocationCluster", camel: "locationCluster" };
                case "admins":
                    return { pascal: "Admin", camel: "admin" };
                case "healthOfficials":
                    return { pascal: "HealthOfficial", camel: "healthOfficial" };
                case "volunteers":
                    return { pascal: "Volunteer", camel: "volunteer" };
                case "communityUsers":
                    return { pascal: "CommunityUser", camel: "communityUser" };
                case "tasks":
                    return { pascal: "Task", camel: "task" };
                case "waterQualityReports":
                    return { pascal: "WaterQualityReport", camel: "waterQualityReport" };
                case "alerts":
                    return { pascal: "Alert", camel: "alert" };
                default:
                    return { pascal: toPascalCase(baseName), camel: toCamelCase(baseName) };
            }
        };
        const modelInfos = orderedFileNames.map(getModelNames);
        // Delete in reverse order to respect foreign key constraints
        for (const modelInfo of modelInfos.reverse()) {
            const model = prisma[modelInfo.camel];
            if (!model) {
                console.log(`Model ${modelInfo.camel} not found in Prisma client, skipping...`);
                continue;
            }
            try {
                const result = yield model.deleteMany({});
                console.log(`Cleared ${result.count} records from ${modelInfo.pascal}`);
            }
            catch (error) {
                console.error(`Error clearing data from ${modelInfo.pascal}:`, error);
            }
        }
    });
}
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const dataDirectory = path_1.default.join(__dirname, "seedData");
        // Define the correct order for seeding to respect foreign key constraints
        const orderedFileNames = [
            "locations.json",
            "locationCluster.json",
            "admins.json",
            "healthOfficials.json",
            "volunteers.json",
            "communityUsers.json",
            "healthReportsSelf.json",
            "healthReportsOthers.json",
            "tasks.json",
            "waterQualityReports.json",
            "alerts.json",
        ];
        // Delete all existing data in reverse order
        yield deleteAllData(orderedFileNames);
        // Seed data
        for (const fileName of orderedFileNames) {
            const filePath = path_1.default.join(dataDirectory, fileName);
            // Check if file exists
            if (!fs_1.default.existsSync(filePath)) {
                console.log(`File ${fileName} not found, skipping...`);
                continue;
            }
            const jsonData = JSON.parse(fs_1.default.readFileSync(filePath, "utf-8"));
            const baseName = path_1.default.basename(fileName, path_1.default.extname(fileName));
            const getModelInfo = (baseName) => {
                switch (baseName) {
                    case "healthReportsSelf":
                        return { pascal: "HealthReportSelf", camel: "healthReportSelf" };
                    case "healthReportsOthers":
                        return { pascal: "HealthReportOthers", camel: "healthReportOthers" };
                    case "locations":
                        return { pascal: "Location", camel: "location" };
                    case "locationCluster":
                        return { pascal: "LocationCluster", camel: "locationCluster" };
                    case "admins":
                        return { pascal: "Admin", camel: "admin" };
                    case "healthOfficials":
                        return { pascal: "HealthOfficial", camel: "healthOfficial" };
                    case "volunteers":
                        return { pascal: "Volunteer", camel: "volunteer" };
                    case "communityUsers":
                        return { pascal: "CommunityUser", camel: "communityUser" };
                    case "tasks":
                        return { pascal: "Task", camel: "task" };
                    case "waterQualityReports":
                        return { pascal: "WaterQualityReport", camel: "waterQualityReport" };
                    case "alerts":
                        return { pascal: "Alert", camel: "alert" };
                    default:
                        return {
                            pascal: toPascalCase(baseName),
                            camel: toCamelCase(baseName),
                        };
                }
            };
            const modelInfo = getModelInfo(baseName);
            const modelName = modelInfo.pascal;
            const modelNameCamel = modelInfo.camel;
            console.log(`Seeding ${modelName}...`);
            if (modelName === "Location") {
                yield insertLocationData(jsonData);
            }
            else if (modelName === "LocationCluster") {
                yield insertLocationClusterData(jsonData);
            }
            else {
                const model = prisma[modelNameCamel];
                if (!model) {
                    console.error(`Model ${modelNameCamel} not found in Prisma client`);
                    continue;
                }
                try {
                    for (const item of jsonData) {
                        const transformedItem = transformDataForModel(item, modelName);
                        yield model.create({
                            data: transformedItem,
                        });
                    }
                    console.log(`Seeded ${modelName} with ${jsonData.length} records from ${fileName}`);
                }
                catch (error) {
                    console.error(`Error seeding data for ${modelName}:`, error);
                }
            }
            // Reset the sequence after seeding each model
            yield resetSequence(modelName, modelNameCamel);
            yield sleep(50);
        }
    });
}
main()
    .catch((e) => console.error(e))
    .finally(() => __awaiter(void 0, void 0, void 0, function* () { return yield prisma.$disconnect(); }));
