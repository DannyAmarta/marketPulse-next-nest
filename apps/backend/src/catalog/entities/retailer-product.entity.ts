import { Field, ID, ObjectType } from "@nestjs/graphql";
import { Retailer } from "./retailer.entity";
import { RetailerOffer } from "./retailer-offer,entity";
import { ProductMapping } from "./product-mapping.entity";

@ObjectType()
export class RetailerProduct{
    @Field(()=>ID)
    id: string;

    @Field()
    retailerId: string;

    @Field()
    externalId: string;

    @Field()
    title: string;

    @Field()
    url: string;

    @Field({nullable: true})
    sku?: string;

    // 🔧 relations (catalog / admin)
    @Field(() => Retailer, {nullable: true})
    retailer?: Retailer;    

    @Field(() => [RetailerOffer], { nullable: true })
    offers?: RetailerOffer[];

    @Field(() => ProductMapping, { nullable: true })
    mapping?: ProductMapping;
    
}
