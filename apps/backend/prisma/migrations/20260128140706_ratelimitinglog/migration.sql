-- CreateTable
CREATE TABLE "analytic"."RateLimitLog" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RateLimitLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "RateLimitLog_key_createdAt_idx" ON "analytic"."RateLimitLog"("key", "createdAt");
