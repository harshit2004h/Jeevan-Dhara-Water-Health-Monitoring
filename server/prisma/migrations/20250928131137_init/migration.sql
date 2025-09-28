-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "postgis";

-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('VOLUNTEER', 'COMMUNITY_USER', 'HEALTH_OFFICIAL', 'ADMIN');

-- CreateEnum
CREATE TYPE "public"."Disease" AS ENUM ('CHOLERA', 'DYSENTERY', 'TYPHOID', 'HEPATITIS_A', 'GIARDIASIS', 'CRYPTOSPORIDIOSIS', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."Severity" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateEnum
CREATE TYPE "public"."Specialization" AS ENUM ('GENERAL_PRACTITIONER', 'PEDIATRICIAN', 'CARDIOLOGIST', 'NEUROLOGIST', 'ORTHOPEDIST', 'DERMATOLOGIST', 'GASTROENTEROLOGIST', 'PSYCHIATRIST', 'RADIOLOGIST', 'ANESTHESIOLOGIST', 'EMERGENCY_MEDICINE', 'INFECTIOUS_DISEASE', 'PUBLIC_HEALTH', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY');

-- CreateEnum
CREATE TYPE "public"."ReportStatus" AS ENUM ('ACTIVE', 'OBSOLETE');

-- CreateEnum
CREATE TYPE "public"."TaskType" AS ENUM ('HEALTH_ASSESSMENT', 'WATER_QUALITY_CHECK', 'DISEASE_OUTBREAK_INVESTIGATION', 'COMMUNITY_EDUCATION', 'EMERGENCY_RESPONSE', 'DATA_COLLECTION', 'EQUIPMENT_MAINTENANCE', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."TaskPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT', 'CRITICAL');

-- CreateEnum
CREATE TYPE "public"."TaskStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "public"."WaterTaste" AS ENUM ('NORMAL', 'BITTER', 'SALTY', 'METALLIC', 'SWEET', 'CHLORINE_TASTE', 'EARTHY', 'FISHY', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."WaterLooks" AS ENUM ('CLEAR', 'CLOUDY', 'DISCOLORED_YELLOW', 'DISCOLORED_BROWN', 'DISCOLORED_RED', 'GREENISH', 'FOAMY', 'PARTICLES_VISIBLE', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."WaterSource" AS ENUM ('TAP_WATER', 'WELL_WATER', 'BOREHOLE', 'SPRING_WATER', 'RIVER_WATER', 'LAKE_WATER', 'RAINWATER', 'BOTTLED_WATER', 'TANKER_WATER', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."SymptomsSeverity" AS ENUM ('LOW', 'VERY_MILD', 'MILD', 'MODERATE', 'SEVERE', 'VERY_SEVERE');

-- CreateEnum
CREATE TYPE "public"."SymptomsOnset" AS ENUM ('SUDDEN', 'GRADUAL');

-- CreateTable
CREATE TABLE "public"."HealthOfficial" (
    "id" SERIAL NOT NULL,
    "cognitoId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'COMMUNITY_USER',
    "phone" TEXT NOT NULL,
    "abhaId" TEXT,
    "age" INTEGER,
    "locationId" INTEGER NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "licenseNumber" TEXT,
    "hospitalName" TEXT,
    "hospitalLocationId" INTEGER,
    "bedsAvailable" INTEGER,
    "specialization" "public"."Specialization"[],
    "doctorsAvailable" INTEGER,
    "emergencyContact" TEXT,
    "emergencyWardsAvailable" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HealthOfficial_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Volunteer" (
    "id" SERIAL NOT NULL,
    "cognitoId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'COMMUNITY_USER',
    "phone" TEXT NOT NULL,
    "age" INTEGER,
    "locationId" INTEGER NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "activeAssignments" INTEGER NOT NULL DEFAULT 0,
    "tasksCompleted" INTEGER NOT NULL DEFAULT 0,
    "peopleHelped" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Volunteer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."CommunityUser" (
    "id" SERIAL NOT NULL,
    "cognitoId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'COMMUNITY_USER',
    "phone" TEXT NOT NULL,
    "age" INTEGER,
    "locationId" INTEGER NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CommunityUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Admin" (
    "id" SERIAL NOT NULL,
    "cognitoId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'COMMUNITY_USER',
    "phone" TEXT NOT NULL,
    "age" INTEGER,
    "locationId" INTEGER NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."HealthReportSelf" (
    "id" SERIAL NOT NULL,
    "communityUserId" TEXT,
    "healthOfficialId" TEXT,
    "volunteerId" TEXT,
    "age" INTEGER NOT NULL,
    "gender" "public"."Gender" NOT NULL,
    "userType" "public"."Role" NOT NULL,
    "symptoms" TEXT[],
    "diseasePredicted" "public"."Disease" NOT NULL,
    "severity" DOUBLE PRECISION NOT NULL,
    "symptomsSeverity" "public"."SymptomsSeverity"[],
    "symptomsDuration" INTEGER NOT NULL,
    "symptomsOnset" "public"."SymptomsOnset" NOT NULL,
    "currentMedication" TEXT,
    "chronicConditions" TEXT[],
    "additionalNotes" TEXT,
    "status" "public"."ReportStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HealthReportSelf_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."HealthReportOthers" (
    "id" SERIAL NOT NULL,
    "reporterId" TEXT NOT NULL,
    "patientName" TEXT NOT NULL,
    "patientAge" INTEGER NOT NULL,
    "patientGender" "public"."Gender" NOT NULL,
    "patientPhone" TEXT NOT NULL,
    "patientEmail" TEXT NOT NULL,
    "patientLocationId" INTEGER NOT NULL,
    "symptoms" TEXT[],
    "communityUserId" TEXT NOT NULL,
    "symptomsSeverity" "public"."SymptomsSeverity"[],
    "symptomsDuration" INTEGER NOT NULL,
    "symptomsOnset" "public"."SymptomsOnset" NOT NULL,
    "currentMedication" TEXT,
    "chronicConditions" TEXT[],
    "additionalNotes" TEXT,
    "diseasePredicted" "public"."Disease" NOT NULL,
    "severity" DOUBLE PRECISION NOT NULL,
    "status" "public"."ReportStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HealthReportOthers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Task" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "description" TEXT,
    "type" "public"."TaskType" NOT NULL,
    "priority" "public"."TaskPriority" NOT NULL DEFAULT 'MEDIUM',
    "dateCompleted" TIMESTAMP(3),
    "status" "public"."TaskStatus" NOT NULL DEFAULT 'ACTIVE',
    "locationId" INTEGER NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "volunteerId" TEXT,
    "healthOfficialId" TEXT NOT NULL,
    "volunteerRequired" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Location" (
    "id" SERIAL NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "postalCode" TEXT NOT NULL,
    "coordinates" geography(Point, 4326) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."WaterQualityReport" (
    "id" SERIAL NOT NULL,
    "communityUserId" TEXT,
    "healthOfficialId" TEXT,
    "volunteerId" TEXT,
    "userType" "public"."Role" NOT NULL,
    "turbidity" DOUBLE PRECISION NOT NULL,
    "phLevel" DOUBLE PRECISION NOT NULL,
    "hardness" DOUBLE PRECISION NOT NULL,
    "tds" DOUBLE PRECISION NOT NULL,
    "chloramines" DOUBLE PRECISION NOT NULL,
    "sulfates" DOUBLE PRECISION NOT NULL,
    "conductivity" DOUBLE PRECISION NOT NULL,
    "organicCarbon" DOUBLE PRECISION NOT NULL,
    "trihalomethanes" DOUBLE PRECISION NOT NULL,
    "waterTaste" "public"."WaterTaste" NOT NULL,
    "waterLooks" "public"."WaterLooks" NOT NULL,
    "waterSource" "public"."WaterSource" NOT NULL,
    "qualityPredicted" DOUBLE PRECISION NOT NULL,
    "deviceId" INTEGER NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "status" "public"."ReportStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WaterQualityReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."LocationCluster" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "coordinates" geography(Point, 4326) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "affected" INTEGER NOT NULL DEFAULT 0,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,

    CONSTRAINT "LocationCluster_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Alert" (
    "id" SERIAL NOT NULL,
    "message" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "disease" "public"."Disease" NOT NULL,
    "severity" "public"."Severity" NOT NULL,
    "clusterId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Alert_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "HealthOfficial_cognitoId_key" ON "public"."HealthOfficial"("cognitoId");

-- CreateIndex
CREATE UNIQUE INDEX "HealthOfficial_email_key" ON "public"."HealthOfficial"("email");

-- CreateIndex
CREATE UNIQUE INDEX "HealthOfficial_abhaId_key" ON "public"."HealthOfficial"("abhaId");

-- CreateIndex
CREATE UNIQUE INDEX "HealthOfficial_licenseNumber_key" ON "public"."HealthOfficial"("licenseNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Volunteer_cognitoId_key" ON "public"."Volunteer"("cognitoId");

-- CreateIndex
CREATE UNIQUE INDEX "Volunteer_email_key" ON "public"."Volunteer"("email");

-- CreateIndex
CREATE UNIQUE INDEX "CommunityUser_cognitoId_key" ON "public"."CommunityUser"("cognitoId");

-- CreateIndex
CREATE UNIQUE INDEX "CommunityUser_email_key" ON "public"."CommunityUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_cognitoId_key" ON "public"."Admin"("cognitoId");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "public"."Admin"("email");

-- AddForeignKey
ALTER TABLE "public"."HealthOfficial" ADD CONSTRAINT "HealthOfficial_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthOfficial" ADD CONSTRAINT "HealthOfficial_hospitalLocationId_fkey" FOREIGN KEY ("hospitalLocationId") REFERENCES "public"."Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthOfficial" ADD CONSTRAINT "HealthOfficial_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Volunteer" ADD CONSTRAINT "Volunteer_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Volunteer" ADD CONSTRAINT "Volunteer_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CommunityUser" ADD CONSTRAINT "CommunityUser_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CommunityUser" ADD CONSTRAINT "CommunityUser_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Admin" ADD CONSTRAINT "Admin_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Admin" ADD CONSTRAINT "Admin_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReportSelf" ADD CONSTRAINT "HealthReportSelf_healthOfficialId_fkey" FOREIGN KEY ("healthOfficialId") REFERENCES "public"."HealthOfficial"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReportSelf" ADD CONSTRAINT "HealthReportSelf_volunteerId_fkey" FOREIGN KEY ("volunteerId") REFERENCES "public"."Volunteer"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReportSelf" ADD CONSTRAINT "HealthReportSelf_communityUserId_fkey" FOREIGN KEY ("communityUserId") REFERENCES "public"."CommunityUser"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReportOthers" ADD CONSTRAINT "HealthReportOthers_communityUserId_fkey" FOREIGN KEY ("communityUserId") REFERENCES "public"."CommunityUser"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReportOthers" ADD CONSTRAINT "HealthReportOthers_reporterId_fkey" FOREIGN KEY ("reporterId") REFERENCES "public"."Volunteer"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HealthReportOthers" ADD CONSTRAINT "HealthReportOthers_patientLocationId_fkey" FOREIGN KEY ("patientLocationId") REFERENCES "public"."Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Task" ADD CONSTRAINT "Task_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Task" ADD CONSTRAINT "Task_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "public"."Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Task" ADD CONSTRAINT "Task_volunteerId_fkey" FOREIGN KEY ("volunteerId") REFERENCES "public"."Volunteer"("cognitoId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Task" ADD CONSTRAINT "Task_healthOfficialId_fkey" FOREIGN KEY ("healthOfficialId") REFERENCES "public"."HealthOfficial"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WaterQualityReport" ADD CONSTRAINT "WaterQualityReport_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WaterQualityReport" ADD CONSTRAINT "WaterQualityReport_volunteerId_fkey" FOREIGN KEY ("volunteerId") REFERENCES "public"."Volunteer"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WaterQualityReport" ADD CONSTRAINT "WaterQualityReport_healthOfficialId_fkey" FOREIGN KEY ("healthOfficialId") REFERENCES "public"."HealthOfficial"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WaterQualityReport" ADD CONSTRAINT "WaterQualityReport_communityUserId_fkey" FOREIGN KEY ("communityUserId") REFERENCES "public"."CommunityUser"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Alert" ADD CONSTRAINT "Alert_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "public"."LocationCluster"("id") ON DELETE CASCADE ON UPDATE CASCADE;
