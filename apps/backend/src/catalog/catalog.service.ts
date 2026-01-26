import { Injectable } from '@nestjs/common';
import { CreateCatalogInput } from './dto/create-catalog.input';
import { UpdateCatalogInput } from './dto/update-catalog.input';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CatalogService {
  constructor(private prisma: PrismaService) {}

  async createProduct(
    name: string,
    brand?: string,
    categoryId?: string
  ){
    return await this.prisma.product.create({
      data:{
        name,
        brand,
        categoryId
      }
    })
  }

  async listProducts(
    skip?: number,
    take?: number,
    categoryId?: string
  ){
    return await this.prisma.product.findMany({
      where: categoryId ? {categoryId: categoryId} : {},
      include:{
        attrs: true,
        media: true
      },
      skip: skip,
      take: take ?? 20,
      orderBy: {createdAt: 'desc'}
    })
  }

  async getProduct(id: string){
    return this.prisma.product.findUnique({
      where: {id},
      include: {
        category: true,
        attrs: true,
        media: true,
        mappings:{
          include:{
            retailerProduct:{
              include:{
                retailer: true,
                offers:{
                  orderBy: {scrapedAt: 'desc'},
                  take: 1
                }
              }
            }
          }
        }
      }
    })
  }
}
