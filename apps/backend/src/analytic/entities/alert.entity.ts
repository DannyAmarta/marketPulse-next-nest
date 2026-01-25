import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { AlertCondition } from '@prisma/client';

@ObjectType()
export class Alert {
  @Field()
  id: string;

  @Field()
  productId: string;

  @Field(()=>AlertCondition)
  condition: AlertCondition;

  @Field(()=>Float)
  threshold: number;

  @Field()
  active: boolean;

  @Field()
  createdAt: Date;
  
}
