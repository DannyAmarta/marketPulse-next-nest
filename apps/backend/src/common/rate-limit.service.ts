import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class RateLimitService{
    constructor(private prisma: PrismaService) {}

    async check(
        key: string,
        limit: number,
        windowMs: number
    ): Promise<void> {
        const now  = new Date()
        const windowStart = new Date(now.getTime() - windowMs)

        const count = await this.prisma.rateLimitLog.count({
            where:{
                key,
                createdAt: {gte: windowStart}
            }
        })

        if(count >= limit){
            throw new Error('Rate limit exceeded')
        }

        await this.prisma.rateLimitLog.create({
            data: {key}
        })
    }
}