/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `Plan` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "auth"."Subscription" ADD COLUMN     "canceledAt" TIMESTAMP(3),
ALTER COLUMN "startedAt" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "Plan_name_key" ON "auth"."Plan"("name");

-- CreateIndex
CREATE INDEX "Subscription_userId_idx" ON "auth"."Subscription"("userId");
