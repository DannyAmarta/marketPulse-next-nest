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

    private async handleCheckoutCompleted()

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