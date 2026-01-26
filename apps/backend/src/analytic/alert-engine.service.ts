import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class AlertEngineService{
    constructor(private prisma: PrismaService) {}

    async evaluate(productId: string, price: number){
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

            if(triggered){
                await this.prisma.alertEvent.create({
                    data:{
                        ruleId: rule.id,
                        price
                    }
                })

                 // TODO: send notification (email / websocket / push)
            }
        }
    }
}