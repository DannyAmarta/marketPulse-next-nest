import { Field, ID, ObjectType } from "@nestjs/graphql";
import { RetailerProduct } from "./retailer-product.entity";

@ObjectType()
export class Retailer{
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field()
    website: string;

    @Field()
    region: string;

    @Field()
    currency: string;

    // 🔧 relations (admin / catalog views)
    @Field(() => [RetailerProduct], { nullable: true })
    products?: RetailerProduct[];
}