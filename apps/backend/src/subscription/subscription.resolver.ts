import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { SubscriptionService } from './subscription.service';
import { Subscription } from './entities/subscription.entity';
import { CreateSubscriptionInput } from './dto/create-subscription.input';
import { UpdateSubscriptionInput } from './dto/update-subscription.input';
import { AuthGuard } from '@nestjs/passport';
import { UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';

@Resolver(() => Subscription)
export class SubscriptionResolver {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @UseGuards(AuthGuard('jwt'))
  @Query(()=>Subscription)//entity blom dibuat
  async findSubscription(@CurrentUser() user){
    return await this.subscriptionService.getActive(user.id)
  }

  @UseGuards(AuthGuard('jwt'))
  @Mutation(()=> Subscription)
  async changePlan(
    @CurrentUser() user,
    @Args('planId') planId: string
  ){
    return await this.subscriptionService.changePlan(user.id, planId)
  }
  
  @UseGuards(AuthGuard('jwt'))
  @Mutation(()=>Boolean)
  async cancelSubscription(
    @CurrentUser() user
  ){
    return await this.subscriptionService.cancel(user.id).then(() => true)
  }
  

}
