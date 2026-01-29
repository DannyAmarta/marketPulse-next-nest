import { UseGuards } from "@nestjs/common";
import { Args, Query, Resolver, Subscription } from "@nestjs/graphql";
import { AuthGuard } from "@nestjs/passport";
import { PrismaService } from "src/prisma/prisma.service";
import { AdminGuard } from "src/user/guards/admin/admin.guard";
import { Payment } from "./entities/payment.entity";

@Resolver()
@UseGuards(AuthGuard('jwt'), AdminGuard)
export class BillingAdminResolver{
    constructor(private prisma: PrismaService){}

    // 1️⃣ PAYMENTS AUDIT
    @Query(()=>[Payment])
    async adminPayments(
        @Args('take', {nullable: true}) take?: number
    ){
        return await this.prisma.payment.findMany({
            take: Math.min(take ?? 50, 100),
            orderBy:{createdAt: 'desc'},
            include:{
                user: {select: {email: true}}
            }
        })
    }

    // 2️⃣ SUBSCRIPTIONS OVERVIEW
    @Query(()=>[Subscription])
    async adminSubscription(){
        return await this.prisma.subscription.findMany({
            orderBy: {startedAt: 'desc'},
            include:{
                user: {select: {email: true}},
                plan: true
            }
        })
    }

    // 3️⃣ STRIPE ↔ DB CONSISTENC
    @Query(() => [Payment])
    async adminBrokenPayments(){
        return await this.prisma.payment.findMany({
            where:{
                status: 'PENDING',
                createdAt:{
                    lt: new Date(Date.now() - 10 * 60_000)
                }
            }
        })
    }
    
}