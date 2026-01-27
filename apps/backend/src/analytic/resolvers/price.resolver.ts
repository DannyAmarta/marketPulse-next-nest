import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { PriceService } from '../services/price.service';
import { PricePoint } from '../entities/price.entity';
import { LatestPrice } from '../entities/latest-price.entity';


@Resolver()
export class PriceResolver {
  constructor(private readonly priceService: PriceService) {}

  @Query(()=>[PricePoint])
  async priceHistory(
    @Args('productId') productId: string,
    @Args('days', {nullable: true}) days?: number  
  ){
    return await this.priceService.getHistory(productId, days ?? 30);
  }

  @Query(() => LatestPrice, { nullable: true })
  async latestPrice(@Args('productId') productId: string) {
    return await this.priceService.getLatest(productId);
  }
}
