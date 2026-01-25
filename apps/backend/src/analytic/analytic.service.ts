import { ForbiddenException, Injectable } from '@nestjs/common';
import { CreateAlertInput } from './dto/create-alert.input';
import { UpdateAnalyticInput } from './dto/update-analytic.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubscriptionService } from 'src/subscription/subscription.service';

@Injectable()
export class AnalyticService {
  constructor(
    private prisma: PrismaService,
    private readonly subscriptionService: SubscriptionService
  ) {}

  async createAlert(userId: string, dto: CreateAlertInput){
    const sub = await this.subscriptionService.getActive(userId);

    const maxAlerts  = sub?.plan.features.alerts;

    const countAlerts = await this.prisma.alertRule.count({
      where:{userId}
    })

    if(countAlerts >= maxAlerts){
      throw new ForbiddenException('Alert limit reached for your plan')
    }

    return await this.prisma.alertRule.create({
      data:{
        userId,
        productId: dto.productId,
        condition: dto.condition,
        threshold: dto.threshold
      }
    })
  }

  async getMyAlerts(userId: string){
    return this.prisma.alertRule.findMany({
      where:{userId},
      orderBy:{createdAt: 'desc'}
    })
  }

  async toggleAlert(userId: string, alertId: string, active: boolean){
    const alert = await this.prisma.alertRule.findUnique({
      where:{id: alertId}
    })

    if(!alert || alert.userId !== userId){
      throw new ForbiddenException('Alert not found')
    }

    return this.prisma.alertRule.update({
      where:{id: alertId},
      data:{active}
    })
  }

  async deleteAlert(userId: string, alertId: string){
    const alert = await this.prisma.alertRule.findUnique({
      where:{id: alertId}
    })

    if(!alert || alert.userId !== userId){
      throw new ForbiddenException('Alert not found')
    }

    await this.prisma.alertRule.delete({
      where:{id: alertId}
    })

    return true;
  }
}
