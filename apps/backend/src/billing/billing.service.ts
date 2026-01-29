import { BadRequestException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "src/prisma/prisma.service";
import Stripe from 'stripe';

@Injectable()
export class BillingService {
    private stripe: Stripe;
    
    constructor(
        private prisma: PrismaService,
        private config: ConfigService
    ) {
        this.stripe = new Stripe(
            this.config.getOrThrow('STRIPE_SECRET_KEY')
        )
    }

    // 🔥 CREATE CHECKOUT SESSION
    async createCheckoutSession(userId: string, planId: string) {
        // 1️⃣ Load plan
        const plan = await this.prisma.plan.findUnique({
            where: { id: planId },
        });

        if (!plan) {
            throw new Error('Plan not found');
        }

        // 2️⃣ Load user
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new Error('User not found');
        }

        // 3️⃣ Ensure Stripe customer exists
        let customerId = user.stripeCustomerId;

        if (!customerId) {
            const customer = await this.stripe.customers.create({
                email: user.email,
            });

            customerId = customer.id;

            await this.prisma.user.update({
                where: { id: user.id },
                data: { stripeCustomerId: customerId },
            });
        }

        // 4️⃣ Create Stripe checkout session
        const session = await this.stripe.checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: ['card'],

            // 🔥 THIS IS THE IMPORTANT LINE
            customer: customerId,

            line_items: [
            {
                // price_data: {
                // currency: 'usd',
                // unit_amount: Math.round(plan.price * 100),
                // recurring: {
                //     interval: plan.interval === 'MONTHLY' ? 'month' : 'year',
                // },
                // product_data: {
                //     name: plan.name,
                // },
                // },
                price: plan.stripePriceId,
                quantity: 1,
            },
            ],
            metadata: {
                userId,
                planId,
            },
            success_url: this.config.getOrThrow('STRIPE_SUCCESS_URL'),
            cancel_url: this.config.getOrThrow('STRIPE_CANCEL_URL'),
        });

        // 5️⃣ Store pending payment
        // await this.prisma.payment.create({
        //     data: {
        //     userId,
        //     stripeSessionId: session.id,
        //     amount: plan.price,
        //     currency: 'usd',
        //     status: 'PENDING',
        //     },
        // });

        // 6️⃣ Return checkout URL
        return session.url;
    }

    async createCustomerPortal(userId: string){
        const user = await this.prisma.user.findUnique({
            where:{id: userId}
        })

        if(!user?.stripeCustomerId){
            throw new BadRequestException('No stripe customer')
        }

        const portal = await this.stripe.billingPortal.sessions.create({
            customer: user.stripeCustomerId,
            return_url: this.config.getOrThrow('STRIPE_SUCCESS_URL')
        })

        return portal.url;
    }

}
