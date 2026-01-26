import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { ScrapeService } from './scrape.service';
import { Scrape } from './entities/scrape.entity';
import { CreateScrapeInput } from './dto/create-scrape.input';
import { UpdateScrapeInput } from './dto/update-scrape.input';

@Resolver(() => Scrape)
export class ScrapeResolver {
  constructor(private readonly scrapeService: ScrapeService) {}

  @Mutation(() => Scrape)
  createScrape(@Args('createScrapeInput') createScrapeInput: CreateScrapeInput) {
    return this.scrapeService.create(createScrapeInput);
  }

  @Query(() => [Scrape], { name: 'scrape' })
  findAll() {
    return this.scrapeService.findAll();
  }

  @Query(() => Scrape, { name: 'scrape' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.scrapeService.findOne(id);
  }

  @Mutation(() => Scrape)
  updateScrape(@Args('updateScrapeInput') updateScrapeInput: UpdateScrapeInput) {
    return this.scrapeService.update(updateScrapeInput.id, updateScrapeInput);
  }

  @Mutation(() => Scrape)
  removeScrape(@Args('id', { type: () => Int }) id: number) {
    return this.scrapeService.remove(id);
  }
}
