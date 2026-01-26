import { CreateMappingInput } from './create-mapping.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMappingInput extends PartialType(CreateMappingInput) {
  @Field(() => Int)
  id: number;
}
