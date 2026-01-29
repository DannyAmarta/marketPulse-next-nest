import { Field, ID, ObjectType } from "@nestjs/graphql";
import { ScrapeStatus } from "@prisma/client";
import { ScrapeJob } from "./scrape-job.entity";
import { Retailer } from "src/catalog/entities/retailer.entity";

@ObjectType()
export class ScrapeTask{
    @Field(() => ID)
    id: string;

    @Field()
    jobId: string;

    @Field()
    retailerId: string;

    @Field()
    targetUrl: string;

    @Field(() => ScrapeStatus)
    status: ScrapeStatus;

    @Field({nullable: true})
    error?: string;

    @Field()
    startedAt: Date;

    @Field({nullable: true})
    finishedAt?: Date;

    @Field(() => ScrapeJob, {nullable: true})
    job?: ScrapeJob;

    @Field(() => Retailer, {nullable: true})
    retailer?: Retailer;
}