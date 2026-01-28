import { Injectable } from "@nestjs/common";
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
    async createCheckoutSession(userId: string, planId: string){
        const plan = await this.prisma.plan.findUnique({
            where:{id: planId}
        })

        if(!plan) throw new Error('Plan not found');
        // create stripe session
        const session = await this.stripe.checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: ['card'],
            customer_email: undefined,
            line_items: [
                {
                    price_data:{
                        currency: 'usd',
                        unit_amount: Math.round(plan.price * 100),
                        recurring:{
                            interval: plan.interval === 'MONTHLY' ? 'month' : 'year'
                        },
                        product_data:{
                            name: plan.name,
                        }
                    },
                    quantity: 1
                }
            ],
            metadata:{
                userId,
                planId
            },
            success_url: this.config.get('STRIPE_SUCCESS_URL'),
            cancel_url: this.config.get('STRIPE_CANCEL_URL')
        })

        await this.prisma.payment.create({
            data:{
                userId,
                stripeSessionId: session.id,
                amount: plan.price,
                currency: 'usd',
                status: 'PENDING'
            }
        })
        return session.url;
    }

}
