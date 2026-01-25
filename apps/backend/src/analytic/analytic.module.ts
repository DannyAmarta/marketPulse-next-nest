import { Module } from '@nestjs/common';
import { AnalyticService } from './analytic.service';
import { AnalyticResolver } from './analytic.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubscriptionService } from 'src/subscription/subscription.service';

@Module({
  providers: [
    AnalyticResolver,
    AnalyticService, 
    PrismaService, 
    SubscriptionService
  ],
})
export class AnalyticModule {}
