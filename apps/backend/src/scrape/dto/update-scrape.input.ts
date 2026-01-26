import { CreateScrapeInput } from './create-scrape.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateScrapeInput extends PartialType(CreateScrapeInput) {
  @Field(() => Int)
  id: number;
}
