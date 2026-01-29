import { UseGuards } from "@nestjs/common";
import { Query, Resolver } from "@nestjs/graphql";
import { AuthGuard } from "@nestjs/passport";
import { PrismaService } from "src/prisma/prisma.service";
import { User } from "src/user/entities/user.entity";
import { AdminGuard } from "src/user/guards/admin/admin.guard";

@Resolver()
@UseGuards(AuthGuard('jwt'), AdminGuard)
export class AlertAdminResolver{
    constructor(private prisma: PrismaService){}

    @Query(() => [User])
    async adminTopAlertUsers(){
        return await this.prisma.user.findMany({
            include:{
                _count:{select:{alertRules: true}}
            },
            orderBy:{
                alertRules:{_count: 'desc'}
            },
            take: 20
        })
    }
}