import { Module } from '@nestjs/common';
import { ScrapeService } from './scrape.service';
import { ScrapeResolver } from './scrape.resolver';
import { MappingService } from 'src/mapping/mapping.service';
import { PriceService } from 'src/analytic/services/price.service';
import { AlertEngineService } from 'src/analytic/services/alert-engine.service';
import { ScrapeAdminResolver } from './scrape.admin.resolver';

@Module({
  providers: [
    ScrapeResolver, 
    ScrapeService, 
    MappingService, 
    PriceService, 
    AlertEngineService, 
    ScrapeAdminResolver
  ],
})
export class ScrapeModule {}
