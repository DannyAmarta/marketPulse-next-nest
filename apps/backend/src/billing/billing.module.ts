import { Module } from '@nestjs/common';
import { BillingService } from './billing.service';
import { BillingResolver } from './billing.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { StripeWebhookController } from './stripe.webhook.controller';
import { BillingAdminResolver } from './billing.admin.resolver';

@Module({
  controllers: [StripeWebhookController],
  providers: [
    BillingResolver, 
    BillingService, 
    PrismaService,
    BillingAdminResolver
  ],
  exports: [BillingService]
})
export class BillingModule {}
