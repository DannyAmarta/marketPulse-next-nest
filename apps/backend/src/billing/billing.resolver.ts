import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { BillingService } from './billing.service';
import { Billing } from './entities/billing.entity';
import { CreateBillingInput } from './dto/create-billing.input';
import { UpdateBillingInput } from './dto/update-billing.input';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Billing)
export class BillingResolver {
  constructor(private readonly billingService: BillingService) {}

  @UseGuards(AuthGuard('jwt'))
  @Mutation(()=> String)
  async createCheckoutSession(
    @CurrentUser() user,
    @Args('planId') planId: string
  ){
    return await this.billingService.createCheckoutSession(user.id, planId)
  }
}
