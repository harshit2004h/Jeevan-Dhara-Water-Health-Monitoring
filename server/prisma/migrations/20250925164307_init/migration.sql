/*
  Warnings:

  - Added the required column `communityUserId` to the `HealthReportOthers` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."HealthReportOthers" ADD COLUMN     "communityUserId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."HealthReportOthers" ADD CONSTRAINT "HealthReportOthers_communityUserId_fkey" FOREIGN KEY ("communityUserId") REFERENCES "public"."CommunityUser"("cognitoId") ON DELETE CASCADE ON UPDATE CASCADE;
