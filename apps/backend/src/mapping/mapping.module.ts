import { Module } from '@nestjs/common';
import { MappingService } from './mapping.service';
import { MappingResolver } from './mapping.resolver';

@Module({
  providers: [MappingResolver, MappingService],
})
export class MappingModule {}
