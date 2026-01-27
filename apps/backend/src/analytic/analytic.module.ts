import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubscriptionService } from 'src/subscription/subscription.service';
import { AnalyticService } from './services/analytic.service';
import { TrendService } from './services/trend.service';
import { PriceService } from './services/price.service';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [ScheduleModule.forRoot()],
  providers: [
    AnalyticService,
    PrismaService, 
    SubscriptionService,
    TrendService,
    PriceService
  ],
})
export class AnalyticModule {}
