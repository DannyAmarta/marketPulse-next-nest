-- AlterTable
ALTER TABLE "scrape"."ScrapeTask" ADD COLUMN     "lockedAt" TIMESTAMP(3),
ADD COLUMN     "workerId" TEXT;

-- CreateIndex
CREATE INDEX "ScrapeTask_status_lockedAt_idx" ON "scrape"."ScrapeTask"("status", "lockedAt");
