import { Resolver, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { AlertEvent } from '../entities/alert-event.entity';

@Resolver(() => AlertEvent)
export class AlertEventsResolver {
  constructor(private prisma: PrismaService) {}

  // 🔥 USER NOTIFICATION FEED
  @UseGuards(AuthGuard('jwt'))
  @Query(() => [AlertEvent])
  async myAlertEvents(@CurrentUser() user) {
    return await this.prisma.alertEvent.findMany({
      where: {
        rule: {
          userId: user.id,
        },
      },
      orderBy: { triggeredAt: 'desc' },
      take: 50,
    });
  }
}
