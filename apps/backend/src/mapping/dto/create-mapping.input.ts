import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateMappingInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
