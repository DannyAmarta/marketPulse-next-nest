import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class TrendService{
    constructor(private prisma: PrismaService) {}

    // SIMPLE MOVING AVERAGE// SIMPLE MOVING AVERAGE
    async computeSMA(productId: string, period: number){
        const points = await this.prisma.pricePoint.findMany({
            where:{productId},
            orderBy:{timestamp: 'desc'},
            take: period
        })

        if(points.length < period) return null;

        const avg = points.reduce((sum, p) => sum + p.price, 0) / points.length;

        return await this.prisma.trendIndicator.create({
            data:{
                productId,
                type: 'SMA',
                value: avg,
                period: `${period}d`
            }
        })
    } 

    async computeVolatility(productId: string, period: number){
        const points = await this.prisma.pricePoint.findMany({
            where:{productId},
            orderBy:{timestamp: 'desc'},
            take: period
        })

        if(points.length < period) return null;

        const mean = points.reduce((s, p) => s + p.price, 0) / points.length;
        const variance = points.reduce((s, p) => s + Math.pow(p.price - mean, 2), 0) / points.length;
        const volatility = Math.sqrt(variance);

        return await this.prisma.trendIndicator.create({
            data:{
                productId,
                type: 'VOLATILITY',
                value: volatility,
                period: `${period}d`
            }
        })
    }


}