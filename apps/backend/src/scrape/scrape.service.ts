import { Injectable } from '@nestjs/common';
import { CreateScrapeInput } from './dto/create-scrape.input';
import { UpdateScrapeInput } from './dto/update-scrape.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { MappingService } from 'src/mapping/mapping.service';
import { PriceService } from '../analytic/services/price.service';
import { AlertEngineService } from 'src/analytic/services/alert-engine.service';
import { logError, logInfo } from 'src/common/logger';

@Injectable()
export class ScrapeService {
  constructor(
    private prisma: PrismaService,
    private readonly mappingService: MappingService,
    private readonly priceService: PriceService,
    private readonly alertEngineService: AlertEngineService
  ) {}

  async createJob(retailerId: string, urls: string[]){
    const job = await this.prisma.scrapeJob.create({
      data:{
        retailerId,
        status: 'PENDING',
        scheduledAt: new Date()
      }
    })

    for (const url of urls){
      await this.prisma.scrapeTask.create({
        data:{
          jobId: job.id,
          url,
          status: 'PENDING'
        }
      })
    }
    return job
  }

  async startTask(taskId: string){
    return await this.prisma.scrapeTask.update({
      where: {id: taskId},
      data:{
        status: 'RUNNING',
        startedAt: new Date()
      }
    })
  }

  async saveRaw(taskId: string, payload: any){
    return await this.prisma.rawPayload.create({
      data:{
        taskId,
        payload
      }
    })
  }

  async saveParsed(rawId: string, parsed:{
    title: string;
    price: number;
    inStock: boolean;
    url: string;
  }){
    return await this.prisma.parsedPayload.create({
      data:{
        rawId,
        ...parsed
      }
    })
  }

  async finishTask(taskId: string, ok: boolean, error?: string){
    return await this.prisma.scrapeTask.update({
        where:{id: taskId},
        data:{
          status: ok? 'SUCCESS' : 'FAILED',
          error,
          finishedAt: new Date()
        }
    })
  }
  
  private async ensureRetailerProduct(params: {
    retailerId: string;
    externalId: string;
    title: string;
    url: string;
    sku?: string;
  }) {
    // try find existing
    const existing = await this.prisma.retailerProduct.findFirst({
      where: {
        retailerId: params.retailerId,
        externalId: params.externalId,
      },
    });

    if (existing) return existing;

    // create new retailer product
    return this.prisma.retailerProduct.create({
      data: {
        retailerId: params.retailerId,
        externalId: params.externalId,
        title: params.title,
        url: params.url,
        sku: params.sku
      },
    });
  }

  async processParsedResult(
    taskId: string,
    retailerId: string,
    externalId: string,
    title: string,
    price: number,
    inStock: boolean,
    url: string,
    sku?: string
  ){
    try {
      // 1️⃣ mark task RUNNING (safety)
      await this.startTask(taskId);

      // 2️⃣ ensure retailer product exists
      const retailerProduct = await this.ensureRetailerProduct({
        retailerId,
        externalId,
        title,
        url,
        sku
      });

      //ambil dari raww idnya(beda sama task.id)
      const raw = await this.prisma.rawPayload.findUnique({
        where: { taskId },
      });

      if (!raw) throw new Error('Raw payload missing');

      // 3️⃣ save parsed payload
      const parsed = await this.prisma.parsedPayload.create({
        data: {
          rawId: raw.id, // or raw.id if you track raw separately
          title,
          price,
          inStock,
          url,
        },
      });

      logInfo('SCRAPE', 'Parsed saved', {
        taskId,
        retailerProductId: retailerProduct.id,
        price,
      });

      // 4️⃣ TRY AUTO MAPPING
      const mapping = await this.mappingService.autoMap(
        retailerProduct.id,
        {
          title,
          price,
          url,
        },
      );

      if (!mapping) {
        // 🔥 unmapped — stop pipeline safely
        logInfo('MAPPING', 'Unmapped retailer product', {
          retailerProductId: retailerProduct.id,
          title,
        });

        await this.finishTask(taskId, true);
        return { mapped: false };
      }

      logInfo('MAPPING', 'Mapped successfully', {
        retailerProductId: retailerProduct.id,
        productId: mapping.productId,
        confidence: mapping.confidence,
      });

      // 5️⃣ INGEST PRICE INTO ANALYTICS
      const pricePoint = await this.priceService.ingestPrice({
        productId: mapping.productId,
        retailerProductId: retailerProduct.id,
        price,
        inStock,
    });

      logInfo('PRICE', 'Price ingested', {
        productId: mapping.productId,
        price,
      });

      // 6️⃣ TRIGGER ALERT ENGINE (ASYNC SAFE)
      await this.alertEngineService.evaluate(mapping.productId, price);

      // 7️⃣ FINISH TASK SUCCESS
      await this.finishTask(taskId, true);

      return{
        mapped: true,
        productId: mapping.productId,
        pricePointId: pricePoint.id,
      };
    } catch (err) {
      // 🔥 ISOLATE FAILURE — SCRAPE MUST NEVER CRASH PIPELINE
      logError('SCRAPE_PIPELINE', 'Pipeline failed', {
        taskId,
        error: err.message,
      });

      await this.finishTask(taskId, false, err.message);

      // IMPORTANT: do NOT throw — worker continues
      return {
        mapped: false,
        error: err.message,
      };
    }
  }

}
