import { InputType, Int, Field } from '@nestjs/graphql';
import { IsEmail } from 'class-validator';

@InputType()
export class CreateAuthInput {
  @Field()
  @IsEmail()
  email: string;
  
  @Field()
  password: string;

  @Field({ nullable: true })
  name?: string;

}
