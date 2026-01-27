import { Injectable } from "@nestjs/common";
import { timestamp } from "rxjs";
import { PrismaService } from "src/prisma/prisma.service";


@Injectable()
export class PriceService{
    constructor(private prisma: PrismaService) {}

    async ingestPrice(params:{
        productId: string,
        retailerProductId: string,
        price: number,
        inStock: boolean
    }){
        // const { productId, retailerProductId, price, inStock } = params;
        // return await this.prisma.pricePoint.create({
        //     data:{
        //         productId,
        //         retailerProductId,
        //         price,
        //         inStock
        //     }
        // })
        
        //normalize timestamp (minute granularity)
        const ts = new Date();
        ts.setSeconds(0, 0);

        return await this.prisma.$transaction(async (tx) => {
            // 1️⃣ UPSERT TIME SERIES POINT
            const point = await tx.pricePoint.upsert({
                where:{
                    productId_retailerProductId_timestamp:{
                        productId: params.productId,
                        retailerProductId: params.retailerProductId,
                        timestamp: ts
                    }
                },
                update:{
                    price: params.price,
                    inStock: params.inStock
                },
                create:{
                    ...params,
                    timestamp: ts
                }
            })

            // 2️⃣ UPDATE LATEST PRICE MATERIALIZED VIEW
            await tx.productLatestPrice.upsert({
                where:{productId: params.productId},
                update:{
                    retailerProductId: params.retailerProductId,
                    price: params.price,
                    inStock: params.inStock,
                    updatedAt: new Date()
                },
                create:{
                    productId: params.productId,
                    retailerProductId: params.retailerProductId,
                    price: params.price,
                    inStock: params.inStock,
                    updatedAt: new Date()
                }
            })

            return point;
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

    async getLatest(productId: string){
        return await this.prisma.productLatestPrice.findUnique({
            where:{productId}
        })
    }
}