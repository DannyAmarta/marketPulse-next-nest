import { Field, ID, ObjectType } from "@nestjs/graphql";
import { ScrapeStatus } from "@prisma/client";
import { ScrapeTask } from "./scrape-task.entity";

@ObjectType()
export class ScrapeJob{
    @Field(() => ID)
    id: string;

    @Field()
    retailerId: string;

    @Field(() => ScrapeStatus)
    status: ScrapeStatus;

    @Field()
    scheduledAt: Date;

    @Field({nullable: true})
    startedAt?: Date;

    @Field({nullable: true})
    finishedAt?: Date;

    // 🔧 relations (admin / ops / monitoring)
    @Field(() => [ScrapeTask])
    tasks: ScrapeTask[];
}