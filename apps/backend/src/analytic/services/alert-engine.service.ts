import { Injectable } from "@nestjs/common";
import { RateLimitService } from "src/common/rate-limit.service";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class AlertEngineService{
    constructor(
        private prisma: PrismaService,
        private readonly rateLimitService: RateLimitService

    ) {}

    private isConditionMet(rule: any, price: number): boolean {
        if (rule.condition === 'PRICE_BELOW') {
            return price < rule.threshold;
        }

        if (rule.condition === 'PRICE_ABOVE') {
            return price > rule.threshold;
        }

        return false;
    }

    async evaluate(productId: string, price: number){
        await this.rateLimitService.check(
            `scrape:evaluate`,
            500,
            60 * 60 * 1000
        );

        const rules = await this.prisma.alertRule.findMany({
            where:{
                productId,
                active: true
            }
        })

        for (const rule of rules){
            let triggered = false;

            if(rule.condition === 'PRICE_BELOW' && price < rule.threshold){
                triggered = true;
            }

            if(rule.condition === 'PRICE_ABOVE' && price > rule.threshold){
                triggered = true;
            }

            if(!triggered) continue;

            const last = await this.prisma.alertEvent.findFirst({
                where:{ruleId: rule.id},
                orderBy:{triggeredAt: 'desc'}
            })
            
            // if(last && Date.now() - last.triggeredAt.getTime() < 60 * 80 * 1000){
            //     continue;
            // }

            const previouslyTriggered = last
                ? this.isConditionMet(rule, last.price)
                : false;

            if (previouslyTriggered) {
                continue;
            }

            // optional cooldown
            if (
                last &&
                Date.now() - last.triggeredAt.getTime() < 60 * 80 * 1000
            ) {
                continue;
            }

            await this.prisma.alertEvent.create({
                data:{
                    ruleId: rule.id,
                    price
                }
            })

            // TODO: notify (email / websocket / push)
        }
    }
}