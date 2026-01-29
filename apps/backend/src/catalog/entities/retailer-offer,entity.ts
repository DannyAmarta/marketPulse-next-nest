import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { RetailerProduct } from './retailer-product.entity';

@ObjectType()
export class RetailerOffer {
  @Field(() => ID)
  id: string;

  @Field()
  retailerProductId: string;

  @Field(() => Float)
  price: number;

  @Field()
  inStock: boolean;

  @Field()
  scrapedAt: Date;

  // 🔧 relation
  @Field(() => RetailerProduct, { nullable: true })
  retailerProduct?: RetailerProduct;
}
