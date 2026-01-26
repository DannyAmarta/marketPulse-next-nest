import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateScrapeInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
