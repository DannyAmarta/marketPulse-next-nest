import { Injectable } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { hash } from 'argon2';
import { User } from './entities/user.entity';


@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(createUserInput: CreateUserInput) {
    const {password, ...user } = createUserInput;
    const hashedPassword = await hash(password);
    return await this.prisma.user.create({
      data:{
        password: hashedPassword,
        role: 'USER',
        ...user
      }
    })
  }

  async getSubscription(user: User){
    const existing = await this.prisma.subscription.findFirst({
      where:{
        userId: user.id,
        status: 'ACTIVE'
      }
    })

    if(existing) return;

    const freePlan = await this.prisma.plan.findUnique({
      where:{ name: 'Free' }
    })

    if (!freePlan) {
      throw new Error('Free plan not found in database');
    }

     return await this.prisma.user.update({
      where: { id: user.id },
      data: {
        subscriptions: {
          create: {
            planId: freePlan.id,
            status: 'ACTIVE',
            startedAt: new Date(),
          },
        },
      },
      include: {
        subscriptions: {
          include: {
            plan: true,
          },
        },
      },
    });
  
  }

}