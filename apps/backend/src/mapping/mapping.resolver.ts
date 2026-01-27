import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MappingService } from './mapping.service';
import { Mapping } from './entities/mapping.entity';
import { CreateMappingInput } from './dto/create-mapping.input';
import { UpdateMappingInput } from './dto/update-mapping.input';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Mapping)
export class MappingResolver {
  constructor(private readonly mappingService: MappingService) {}

  @UseGuards(AuthGuard('jwt'))
  // @Query(()=>[RetailerProduct])
  async unmappedRetailerProduct(@CurrentUser() user){
     // TODO: later restrict to ADMIN role
    return await this.mappingService.listUnmapped();
  }

  @UseGuards(AuthGuard('jwt'))
  @Mutation(()=>Boolean)
  async  manualMap(
    @Args('productId') productId: string,
    @Args('retailerProductId') retailerProductId: string    
  ) {
    return this.mappingService.manualMap(productId, retailerProductId).then(()=> true);
  }

}
