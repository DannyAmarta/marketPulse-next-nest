import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Mapping {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
