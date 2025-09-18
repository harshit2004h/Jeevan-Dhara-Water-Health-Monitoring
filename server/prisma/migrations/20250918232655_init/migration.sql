-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "postgis";

-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('VOLUNTEER', 'COMMUNITY_USER', 'HEALTH_OFFICIAL', 'ADMIN');

-- CreateEnum
CREATE TYPE "public"."Disease" AS ENUM ('CHOLERA', 'DYSENTERY', 'TYPHOID', 'HEPATITIS_A', 'GIARDIASIS', 'CRYPTOSPORIDIOSIS', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."Severity" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "userCognitoId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL,
    "phone" TEXT NOT NULL,
    "abhaId" TEXT,
    "age" INTEGER NOT NULL,
    "locationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Location" (
    "id" SERIAL NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "coordinates" geography(Point, 4326) NOT NULL,
    "clusterId" INTEGER,

    CONSTRAINT "Location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."HealthReport" (
    "id" SERIAL NOT NULL,
    "userCognitoId" TEXT NOT NULL,
    "symptoms" TEXT[],
    "severity" DOUBLE PRECISION NOT NULL,
    "diseasePred" "public"."Disease" NOT NULL,
    "taste" TEXT NOT NULL,
    "looks" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "locationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HealthReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."WaterQualityReport" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "turbidity" DOUBLE PRECISION NOT NULL,
    "pHlevel" DOUBLE PRECISION NOT NULL,
    "hardness" DOUBLE PRECISION NOT NULL,
    "tds" DOUBLE PRECISION NOT NULL,
    "chloramines" DOUBLE PRECISION NOT NULL,
    "suflates" DOUBLE PRECISION NOT NULL,
    "conductivity" DOUBLE PRECISION NOT NULL,
    "organicCarbon" DOUBLE PRECISION NOT NULL,
    "trihalomethanes" DOUBLE PRECISION NOT NULL,
    "qualityPred" DOUBLE PRECISION NOT NULL,
    "deviceId" INTEGER NOT NULL,
    "locationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WaterQualityReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."LocationCluster" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LocationCluster_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Alert" (
    "id" SERIAL NOT NULL,
    "message" TEXT NOT NULL,
    "severity" "public"."Severity" NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Alert_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."_UserAlerts" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_UserAlerts_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_userCognitoId_key" ON "public"."User"("userCognitoId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE INDEX "_UserAlerts_B_index" ON "public"."_UserAlerts"("B");

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Location" ADD CONSTRAINT "Location_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReport" ADD CONSTRAINT "HealthReport_userCognitoId_fkey" FOREIGN KEY ("userCognitoId") REFERENCES "public"."User"("userCognitoId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReport" ADD CONSTRAINT "HealthReport_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WaterQualityReport" ADD CONSTRAINT "WaterQualityReport_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WaterQualityReport" ADD CONSTRAINT "WaterQualityReport_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Alert" ADD CONSTRAINT "Alert_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_UserAlerts" ADD CONSTRAINT "_UserAlerts_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."Alert"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_UserAlerts" ADD CONSTRAINT "_UserAlerts_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
