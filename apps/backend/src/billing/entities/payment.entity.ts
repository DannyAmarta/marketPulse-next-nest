import { Field, Float, ID, ObjectType } from "@nestjs/graphql";
import { PaymentStatus } from "@prisma/client";
import { User } from "src/user/entities/user.entity";

@ObjectType()
export class Payment{
    @Field(()=>ID)
    id: string;

    @Field()
    userId: string;

    @Field({nullable: true})
    subscriptionId?: string;

    @Field()
    stripeSessionId: string;

    @Field({nullable: true})
    stripePaymentIntent?: string;

    @Field(()=>Float)
    amount: number;

    @Field()
    currency: string;

    @Field(() => PaymentStatus)
    status: PaymentStatus;

    @Field()
    createdAt: Date;

    // 🔥 ADMIN VIEW ONLY
    @Field(() => User, {nullable: true})
    user?: User;
}