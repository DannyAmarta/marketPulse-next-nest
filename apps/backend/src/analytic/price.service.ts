import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class PriceService{
    constructor(private prisma: PrismaService) {}

    async ingestPrice(
        productId: string,
        retailerProductId: string,
        price: number,
        inStock: boolean
    ){
        return await this.prisma.pricePoint.create({
            data:{
                productId,
                retailerProductId,
                price,
                inStock
            }
        })
    }

    async getHistory(productId: string, days: number = 30){
        const since = new Date(Date.now() - days * 86400000);
        return await this.prisma.pricePoint.findMany({
            where:{
                productId,
                timestamp: { gte: since }
            },
            orderBy:{ timestamp: 'asc' }
        })
    }

}