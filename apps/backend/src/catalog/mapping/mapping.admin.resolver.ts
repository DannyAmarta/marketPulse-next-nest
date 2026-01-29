import { UseGuards } from "@nestjs/common";
import { Query, Resolver } from "@nestjs/graphql";
import { AuthGuard } from "@nestjs/passport";
import { PrismaService } from "src/prisma/prisma.service";
import { AdminGuard } from "src/user/guards/admin/admin.guard";
import { RetailerProduct } from "../entities/retailer-product.entity";
import { ProductMapping } from "../entities/product-mapping.entity";

@Resolver()
@UseGuards(AuthGuard('jwt'), AdminGuard)
export class MappingAdminResolver{
    constructor(private prisma: PrismaService){}

    // 5️⃣ UNMAPPED
    @Query(() => [RetailerProduct])
    async adminUnmappedRetailerProduct(){
        return await this.prisma.$queryRaw`
            SELECT rp.*
            FROM catalog."RetailerProduct" rp
            LEFT JOIN catalog."ProductMapping" pm
                ON rp.id = pm."retailerProductId"
            WHERE pm.id IS NULL
            LIMIT 100
        `;
    }
    
    // 6️⃣ LOW CONFIDENCE
    @Query(() => [ProductMapping])
    async adminLowConfidenceMappings(){
        return await this.prisma.productMapping.findMany({
            where:{confidence: {lt: 0.7}},
            include:{
                product: true,
                retailerProduct: true
            },
            orderBy: {confidence: 'asc'},
            take: 50
        })
    }
    
}