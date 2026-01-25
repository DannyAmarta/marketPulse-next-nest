import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BillingGuard implements CanActivate {
  constructor(private prisma:PrismaService) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean>{
    const req = ctx.switchToHttp().getRequest();
    const user = req.user;

    if(!user?.id){
      throw new ForbiddenException('Not authenticated');
    }

    // find ACTIVE subscription
    const sub = await this.prisma.subscription.findFirst({
      where:{
        userId: user.id,
        status: 'ACTIVE'
      },
      include:{
        plan: true,
      }
    })

    if(!sub){
      throw new ForbiddenException('No active subscription');
    }

    // attach for next guards + controllers
    req.subscription = sub;
    req.plan = sub.plan;
    req.features = sub.plan.features;

    return true;
  }
}
