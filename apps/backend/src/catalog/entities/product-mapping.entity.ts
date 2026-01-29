import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Product } from './product.entity';
import { RetailerProduct } from './retailer-product.entity';

@ObjectType()
export class ProductMapping {
  @Field(() => ID)
  id: string;

  @Field()
  productId: string;

  @Field()
  retailerProductId: string;

  @Field(() => Float)
  confidence: number;

  @Field()
  createdAt: Date;

  // 🔧 relations
  @Field(() => Product, { nullable: true })
  product?: Product;

  @Field(() => RetailerProduct, { nullable: true })
  retailerProduct?: RetailerProduct;
}
