import { Field, Float, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class LatestPrice{
    @Field()
    product: string;

    @Field(() => Float)
    price: number;

    @Field()
    inStock: boolean;

    @Field()
    updatedAt: Date;
}