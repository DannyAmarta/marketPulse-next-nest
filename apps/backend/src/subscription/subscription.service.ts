import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SubscriptionService {
  constructor(private prisma: PrismaService) {}
  // Get current active subscription
  async getActive(userId: string) {
    return this.prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE' },
      include: { plan: true },
    });
  }

  // Upgrade / downgrade plan
  async changePlan(userId: string, newPlanId: string){
    const active = await this.getActive(userId);

    if(!active){
      throw new BadRequestException('No active subscription');
    }

    // same plan → no-op
    if(active.planId === newPlanId){
      return active;
    }

    // close old subscription
    await this.prisma.subscription.update({
      where:{ id: active.id },
      data:{
        status: 'EXPIRED',
        endsAt: new Date()
      }
    })

    // create new active subscription
    const newSub = await this.prisma.subscription.create({
      data:{
        userId,
        planId: newPlanId,
        status: 'ACTIVE',
        startedAt: new Date()
      },
      include: {plan: true}
    })

    return newSub
  }

  // Cancel subscription (immediate for now)
  async cancel(userId: string) {
    await this.prisma.subscription.updateMany({
      where: { userId, status: 'ACTIVE' },
      data: {
        status: 'CANCELED',
        canceledAt: new Date(),
        endsAt: new Date(),
      },
    });
  }
}

