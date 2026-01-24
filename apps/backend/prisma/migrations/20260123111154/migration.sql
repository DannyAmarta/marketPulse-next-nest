/*
  Warnings:

  - Added the required column `refreshHash` to the `Session` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "auth"."Session" ADD COLUMN     "refreshHash" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Session_userId_idx" ON "auth"."Session"("userId");
