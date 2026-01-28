import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CatalogService } from './catalog.service';
import { CreateCatalogInput } from './dto/create-catalog.input';
import { UpdateCatalogInput } from './dto/update-catalog.input';
import { Product } from './entities/product.entity';

@Resolver(() => Product)
export class CatalogResolver {
  constructor(private readonly catalogService: CatalogService) {}

  @Query(()=> [Product])
  async getProductList(
    @Args('categoryId', {nullable: true}) categoryId?: string,
    @Args('skip', {nullable: true}) skip?: number,
    @Args('take', {nullable: true}) take?: number
  ){
    return await this.catalogService.listProducts(skip, take, categoryId);
  }

  @Query(()=>Product, {nullable: true})
  async getProduct(@Args('id') id: string){
    return this.catalogService.getProduct(id);
  }

  // @Query(()=>[Product])
  // async searchProducts(
  //   @Args('q') q: string,
  //   @Args('skip', {nullable: true}) skip?: number, 
  //   @Args('take', {nullable: true}) take?: number, 
  //   @Args('categoryId', {nullable: true}) categoryId?: string, 
  // ){
  //   return await this.catalogService.searchProduct({
  //     q,
  //     skip,
  //     take,
  //     categoryId
  //   });
  // }
  
  @Query(()=>[Product])
  async searchProducts(
    @Args('q') q: string,
    @Args('categoryId', {nullable: true}) categoryId?: string, 
    @Args('brand', {nullable: true}) brand?: string, 
    @Args('skip', {nullable: true}) skip?: number, 
    @Args('take', {nullable: true}) take?: number, 
  ){
    return await this.catalogService.searchProducts({
      q,
      categoryId,
      brand,
      skip,
      take,
    });
  }
}
