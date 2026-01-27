import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class PricePoint {
  @Field()
  id: string;

  @Field()
  productId: string;

  @Field(() => Float)
  price: number;

  @Field()
  inStock: boolean;

  @Field()
  timestamp: Date;
}
