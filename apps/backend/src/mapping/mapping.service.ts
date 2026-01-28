import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CatalogService } from '../catalog/catalog.service';

@Injectable()
export class MappingService {
    constructor(
        private prisma: PrismaService,
        private readonly catalogService: CatalogService
    ){}

    // naive matching first (later replace by search engine)
    // private async findCandidates(title: string){
    //     const keywords = title.toLowerCase()
    //                           .replace(/[^a-z0-9 ]/g, '')
    //                           .split(' ')
    //                           .filter(w => w.length > 2);
        
    //     if(!keywords.length) return [];
        
    //     // naive matching first (later replace by search engine)
    //     return await this.prisma.product.findMany({
    //         where:{
    //             OR: keywords.map(k => ({
    //                 name:{
    //                     contains: k,
    //                     mode: 'insensitive'
    //                 }
    //             }))
    //         },
    //         take: 10
    //     })
    // }
    
    private async findCandidates(title: string) {
        const results = await this.catalogService.searchProducts({
            q: title,
            take: 10,
        });

        return results;
    }


    private async normalize(str: string){
        return str.toLowerCase()
                  .replace(/[^a-z0-9 ]/g, '')
                  .replace(/\s+/g, ' ')
                  .trim();
    }

    private similarity(a: string, b: string): number {
        if (a === b) return 1;

        const aWords = new Set(a.split(' '));
        const bWords = new Set(b.split(' '));

        const common = [...aWords].filter(w => bWords.has(w)).length;
        const total = Math.max(aWords.size, bWords.size);

        return common / total;
    }

    private async pickBestMatch(title: string, products: any[]){
        const normTitle = await this.normalize(title);

        let best: {
            product: { id: string; name: string };
            confidence: number;
        } | null = null;

        for (const product of products){
            const normName = await this.normalize(product.name);

           const score = await this.similarity(normTitle, normName);

            if (!best || score > best.confidence) {
                best = {
                product,
                confidence: score,
                };
            }
        }
        return best;
    }

     // MAIN ENTRY — TRY AUTO MAP AFTER SCRAPE
    async autoMap(retailerProductId: string, parsed: {
        title: string;
        price: number;
        url: string;
    }) {
        // 1. already mapped? skip
        const existing = await this.prisma.productMapping.findUnique({
        where: { retailerProductId },
        });

        if (existing) return existing;

        // 2. try to find best product match
        const candidates = await this.findCandidates(parsed.title);

        if (!candidates.length) {
        // unmapped → admin later
        return null;
        }

        // 3. score candidates
        const best = await this.pickBestMatch(parsed.title, candidates);

        if (!best || best.confidence < 0.6) {
        // low confidence → do NOT auto map
        return null;
        }

        // 4. create mapping
        return await this.prisma.productMapping.create({
        data: {
            productId: best.product.id,
            retailerProductId,
            confidence: best.confidence,
        },
        });
    }

    // MANUAL MAP (ADMIN / OPERATOR)
    async manualMap(productId: string, retailerProductId: string){
        // ensure uniqueness
        const exists = await this.prisma.productMapping.findFirst({
            where:{
                OR: [{productId}, {retailerProductId}]
            }
        })
        if(exists){
            throw new BadRequestException('Already mapped')
        }
        return await this.prisma.productMapping.create({
            data:{
                productId,
                retailerProductId,
                confidence: 1
            }
        })
    }

    async listUnmapped(limit = 50){
        return await this.prisma.retailerProduct.findMany({
            where:{
                mapping: null
            },
            include:{
                retailer: true,
                offers:{
                    orderby:{scrapedAt: 'desc'},
                    take: 1
                }
            },
            take: limit
        })
    }
}
