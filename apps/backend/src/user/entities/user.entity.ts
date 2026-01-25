import { ObjectType, Field, ID } from '@nestjs/graphql';
import { UserRole } from '@prisma/client';

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  name?: string;

  @Field(() => UserRole)
  role: UserRole;

  @Field()
  createdAt: Date;
}