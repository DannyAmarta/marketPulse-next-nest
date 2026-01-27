import { ObjectType, Field, Float } from '@nestjs/graphql';

@ObjectType()
export class AlertEvent {
  @Field()
  id: string;

  @Field(() => Float)
  price: number;

  @Field()
  triggeredAt: Date;
}
