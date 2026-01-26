import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class Product{
    @Field()
    id: string;

    @Field()
    name: string;

    @Field({nullable: true})
    brand?: string;

    @Field({nullable: true})
    categoryId?: string;

    @Field()
    createdAt: Date;
}