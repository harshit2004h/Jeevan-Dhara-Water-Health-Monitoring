import dotenv from "dotenv";
import { app } from "./app";
import { PrismaClient } from "@prisma/client";

dotenv.config({ path: "./.env" });

const prisma = new PrismaClient();

async function startServer() {
    try {
        await prisma.$connect(); // ensures DB connection works

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`✅ Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error("❌ Database connection failed:", err);
        process.exit(1);
    }
}

startServer();
