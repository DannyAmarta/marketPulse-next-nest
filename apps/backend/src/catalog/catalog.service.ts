import { Injectable } from '@nestjs/common';
import { CreateCatalogInput } from './dto/create-catalog.input';
import { UpdateCatalogInput } from './dto/update-catalog.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { contains } from 'class-validator';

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

  async searchProduct(params:{
    q: string;
    skip?: number;
    take?: number;
    categoryId?: string
  }){
    const { q, skip = 0, take = 20, categoryId } = params;

    // 🔹 sanitize
    const query = q.trim();

    if (!query) {
      return [];
    }

    // 🔹 base filter
    const where: any = {
      OR: [
        {
          name: {
            contains: query,
            mode: 'insensitive',
          },
        },
        {
          brand: {
            contains: query,
            mode: 'insensitive',
          },
        },
      ],
    };

    // optional category filter
    if (categoryId) {
      where.categoryId = categoryId;
    }

    // 🔹 fetch products
    const products = await this.prisma.product.findMany({
      where,
      skip,
      take: Math.min(take, 50), // HARD LIMIT (VERY IMPORTANT)
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        category: true,
      },
    });

    return products;
  }

}
