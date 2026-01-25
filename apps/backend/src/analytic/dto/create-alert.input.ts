import { InputType, Int, Field, Float } from '@nestjs/graphql';
import { AlertCondition } from '@prisma/client';

@InputType()
export class CreateAlertInput {
  @Field()
  productId: string;

  @Field(()=>AlertCondition)
  condition: AlertCondition;

  @Field(()=>Float)
  threshold: number;
}