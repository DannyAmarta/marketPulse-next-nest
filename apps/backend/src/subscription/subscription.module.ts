import { Module } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import { SubscriptionResolver } from './subscription.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { BillingGuard } from './guards/billing/billing.guard';
import { FeatureGuard } from './guards/feature/feature.guard';

@Module({
  providers: [
    SubscriptionResolver, 
    SubscriptionService, 
    PrismaService
  ],
  exports: [
    BillingGuard,
    FeatureGuard
  ]
})
export class SubscriptionModule {}
