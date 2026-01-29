import { Controller, Headers, Post, Req } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { BillingService } from "./billing.service";
import { ConfigService } from "@nestjs/config";

@Controller('stripe')
export class StripeWebhookController {
    constructor(
        private prisma: PrismaService,
        private billingService: BillingService,
        private config: ConfigService,
    ){}

    // 🔥 PAYMENT SUCCESS HANDLER
    private async handleCheckoutCompleted(session: any){
        const userId = session.metadata.userId;
        const planId = session.metadata.planId;

        // mark payment success
        const payment = await this.prisma.payment.update({
            where:{stripeSessionId: session.id},
            data:{
                status: 'SUCCEEDED',
                stripePaymentIntent: session.payment_intent
            }
        })

        // EXPIRE OLD SUBSCRIPTIONS
        await this.prisma.subscription.updateMany({
            where:{
                userId,
                status: 'ACTIVE'
            },
            data:{
                status: 'EXPIRED',
                endsAt: new Date()
            }
        })

        // CREATE NEW ACTIVE SUBSCRIPTION
        await this.prisma.subscription.create({
            data:{
                userId,
                planId,
                status: 'ACTIVE',
                startedAt: new Date()
            }
        })
    }

    @Post('webhook')
    async handleWebhook(
        @Req() req: any,
        @Headers('stripe-signature') sig: string
    ){
        const rawBody = req.rawBody;

        const event = this.billingService['stripe'].webhooks.constructEvent(
            rawBody,
            sig,
            this.config.getOrThrow('STRIPE_WEBHOOK_SECRET')
        )
        
        switch(event.type){
            case 'checkout.session.completed':
                await this.handleCheckoutCompleted(event.data.object as any)
                break;
        }

        return {received: true};
    }

}