import { Query, Resolver } from "@nestjs/graphql";
import { AuthGuard } from "@nestjs/passport";
import { PrismaService } from "src/prisma/prisma.service";
import { AdminGuard } from "src/user/guards/admin/admin.guard";
import { ScrapeTask } from "./entities/scrape-task.entity";
import { UseGuards } from "@nestjs/common";

@Resolver()
@UseGuards(AuthGuard('jwt'), AdminGuard)
export class ScrapeAdminResolver{
    constructor(private prisma: PrismaService){}

    @Query(() => [ScrapeTask])
    async adminFailedScrapes(){
        return await this.prisma.scrapeTask.findMany({
            where:{status: 'FAILED'},
            orderBy:{finishedAt: 'desc'},
            take: 50
        })
    }

}