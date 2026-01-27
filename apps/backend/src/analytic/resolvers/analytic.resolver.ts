import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UseGuards } from '@nestjs/common';
import { Alert } from '../entities/alert.entity';
import { AnalyticService } from '../services/analytic.service';
import { CreateAlertInput } from '../dto/create-alert.input';


@Resolver(() => Alert)
export class AnalyticResolver {
  constructor(private readonly analyticService: AnalyticService) {}

  @UseGuards(AuthGuard('jwt'))
  @Mutation(()=>Alert)
  async createAlert(
    @CurrentUser() user,
    @Args('createAlertInput') createAlertInput: CreateAlertInput
  ){
    return await this.analyticService.createAlert(user.id, createAlertInput);
  }

  @UseGuards(AuthGuard('jwt'))
  @Mutation(() => [Alert])
  async getAlerts(@CurrentUser() user){
    return await this.analyticService.getMyAlerts(user.id)
  }

  @UseGuards(AuthGuard('jwt'))
  @Mutation(() => Alert)
  async toggleAlert(
    @CurrentUser() user,
    @Args('alertId') alertId: string,
    @Args('active') active: boolean
  ){
    return await this.analyticService.toggleAlert(user.id, alertId, active)
  }

  @UseGuards(AuthGuard('jwt'))
  @Mutation(()=>Boolean)
  async deleteAlert(
    @CurrentUser() user,
    @Args('alertId') alertId: string
  ){
    return await this.analyticService.deleteAlert(user.id, alertId);
  }
}
