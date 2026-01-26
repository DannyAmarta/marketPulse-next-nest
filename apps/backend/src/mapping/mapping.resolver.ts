import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MappingService } from './mapping.service';
import { Mapping } from './entities/mapping.entity';
import { CreateMappingInput } from './dto/create-mapping.input';
import { UpdateMappingInput } from './dto/update-mapping.input';

@Resolver(() => Mapping)
export class MappingResolver {
  constructor(private readonly mappingService: MappingService) {}

  @Mutation(() => Mapping)
  createMapping(@Args('createMappingInput') createMappingInput: CreateMappingInput) {
    return this.mappingService.create(createMappingInput);
  }

  @Query(() => [Mapping], { name: 'mapping' })
  findAll() {
    return this.mappingService.findAll();
  }

  @Query(() => Mapping, { name: 'mapping' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.mappingService.findOne(id);
  }

  @Mutation(() => Mapping)
  updateMapping(@Args('updateMappingInput') updateMappingInput: UpdateMappingInput) {
    return this.mappingService.update(updateMappingInput.id, updateMappingInput);
  }

  @Mutation(() => Mapping)
  removeMapping(@Args('id', { type: () => Int }) id: number) {
    return this.mappingService.remove(id);
  }
}
