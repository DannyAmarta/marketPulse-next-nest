import { Injectable } from '@nestjs/common';
import { CreateScrapeInput } from './dto/create-scrape.input';
import { UpdateScrapeInput } from './dto/update-scrape.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { MappingService } from 'src/mapping/mapping.service';
import { PriceService } from '../analytic/services/price.service';
import { AlertEngineService } from 'src/analytic/services/alert-engine.service';
import { logError, logInfo } from 'src/common/logger';
import { parsePayload, scrapeUrl, sleep } from 'src/common/utils';
import { RateLimitService } from '../common/rate-limit.service';

@Injectable()
export class ScrapeService {
  constructor(
    private prisma: PrismaService,
    private readonly mappingService: MappingService,
    private readonly priceService: PriceService,
    private readonly alertEngineService: AlertEngineService,
    private readonly rateLimitService: RateLimitService
  ) {}

  async createJob(retailerId: string, urls: string[], userId){
    await this.rateLimitService.check(
      `scrape:job:${userId}`,
      10,                 // 10 jobs
      60 * 60 * 1000      // per hour
    )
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

  // async saveRaw(taskId: string, payload: any){
  //   return await this.prisma.rawPayload.create({
  //     data:{
  //       taskId,
  //       payload
  //     }
  //   })
  // }

  async saveRaw(taskId: string, payload: any) {
    return this.prisma.rawPayload.upsert({
      where: { taskId },
      update: {
        payload,
      },
      create: {
        taskId,
        payload,
      },
    });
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
          finishedAt: new Date(),


          lockedAt: null,
          workerId: null, 
        }
    })
  }
  
  // private async ensureRetailerProduct(params: {
  //   retailerId: string;
  //   externalId: string;
  //   title: string;
  //   url: string;
  //   sku?: string;
  // }) {
  //   // try find existing
  //   const existing = await this.prisma.retailerProduct.findFirst({
  //     where: {
  //       retailerId: params.retailerId,
  //       externalId: params.externalId,
  //     },
  //   });

  //   if (existing) return existing;

  //   // create new retailer product
  //   return this.prisma.retailerProduct.create({
  //     data: {
  //       retailerId: params.retailerId,
  //       externalId: params.externalId,
  //       title: params.title,
  //       url: params.url,
  //       sku: params.sku
  //     },
  //   });
  // }

  private async ensureRetailerProduct(params: {
    retailerId: string;
    externalId: string;
    title: string;
    url: string;
    sku?: string;
  }) {
    return this.prisma.retailerProduct.upsert({
      where: {
        retailerId_externalId: {
          retailerId: params.retailerId,
          externalId: params.externalId,
        },
      },
      update: {
        title: params.title,
        url: params.url,
        sku: params.sku,
      },
      create: {
        retailerId: params.retailerId,
        externalId: params.externalId,
        title: params.title,
        url: params.url,
        sku: params.sku,
      },
    });
  }

  private async finalizeJobIfDoneByTask(taskId: string) {
    // 1️⃣ get jobId from task
    const task = await this.prisma.scrapeTask.findUnique({
      where: { id: taskId },
      select: { jobId: true },
    });

    if (!task) return;

    // 2️⃣ fetch all task statuses for job
    const tasks = await this.prisma.scrapeTask.findMany({
      where: { jobId: task.jobId },
      select: { status: true },
    });

    // 3️⃣ check completion
    const allFinished = tasks.every(
      t => t.status === 'SUCCESS' || t.status === 'FAILED',
    );

    if (!allFinished) return;

    const hasSuccess = tasks.some(t => t.status === 'SUCCESS');

    // 4️⃣ finalize job
    await this.prisma.scrapeJob.update({
      where: { id: task.jobId },
      data: {
        status: hasSuccess ? 'SUCCESS' : 'FAILED',
        finishedAt: new Date(),
      },
    });

    logInfo('SCRAPE_JOB', 'Job finalized', {
      jobId: task.jobId,
      status: hasSuccess ? 'SUCCESS' : 'FAILED',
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
    let success = false;
    let error: string | undefined;
    let result: any = { mapped: false };

    try {
      // 1️⃣ mark task RUNNING (safety)
      // await this.startTask(taskId);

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
      // const parsed = await this.prisma.parsedPayload.create({
      //   data: {
      //     rawId: raw.id, // or raw.id if you track raw separately
      //     title,
      //     price,
      //     inStock,
      //     url,
      //   },
      // });

      // 3️⃣ save parsed payload (idempotent)
      await this.prisma.parsedPayload.upsert({
        where: {
          rawId: raw.id,
        },
        update: {
          title,
          price,
          inStock,
          url,
        },
        create: {
          rawId: raw.id,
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

        // await this.finishTask(taskId, true);
        // return { mapped: false };

        success = true; // pipeline is still SUCCESS
        result = { mapped: false };
        return result;
      }

      // logInfo('MAPPING', 'Mapped successfully', {
      //   retailerProductId: retailerProduct.id,
      //   productId: mapping.productId,
      //   confidence: mapping.confidence,
      // });

      // 5️⃣ INGEST PRICE INTO ANALYTICS
      const pricePoint = await this.priceService.ingestPrice({
        productId: mapping.productId,
        retailerProductId: retailerProduct.id,
        price,
        inStock,
    });

      // logInfo('PRICE', 'Price ingested', {
      //   productId: mapping.productId,
      //   price,
      // });

      // 6️⃣ TRIGGER ALERT ENGINE (ASYNC SAFE)
      await this.alertEngineService.evaluate(mapping.productId, price);

      // 7️⃣ FINISH TASK SUCCESS
      // await this.finishTask(taskId, true);

      // return{
      //   mapped: true,
      //   productId: mapping.productId,
      //   pricePointId: pricePoint.id,
      // };
      success = true;
      result = {
        mapped: true,
        productId: mapping.productId,
        pricePointId: pricePoint.id,
      };

      return result;
    } catch (err) {
      error = err.message;
      // 🔥 ISOLATE FAILURE — SCRAPE MUST NEVER CRASH PIPELINE
      logError('SCRAPE_PIPELINE', 'Pipeline failed', {
        taskId,
        // error: err.message,
        error
      });

      // await this.finishTask(taskId, false, err.message);

      // IMPORTANT: do NOT throw — worker continues
      return {
        mapped: false,
        // error: err.message,
        error
      };
    } finally {
      // 🔥 SINGLE TERMINAL STATE WRITE (ISSUE 5 FIXED)
      await this.finishTask(taskId, success, error)
      // 🔥 ADD THIS LINE
      await this.finalizeJobIfDoneByTask(taskId);
    }
  }

  async claimTask(workerId: string){
    const now = new Date();
    const leaseExpiry = new Date(Date.now() - 5 * 60 * 1000); //5 menit

    // 1️⃣ find claimable task
    const task = await this.prisma.scrapeTask.findFirst({
      where:{
        status: 'PENDING',
        OR:[
          {lockedAt: null},
          {lockedAt: {lt: leaseExpiry}}
        ]
      },
      orderBy:{
        id: 'asc'
      }
    })

    if(!task) return null;

  // 2️⃣ atomically claim it
  //     Why updateMany instead of update?
  // Because:
  // updateMany returns count
  // ensures atomic lock acquisition

    // prevents race where two workers update same row
    return await this.prisma.scrapeTask.updateMany({
      where:{
        id: task.id,
        OR:[
          {lockedAt: null},
          {lockedAt: {lt: leaseExpiry}},
        ]
      },
      data:{
        status: 'RUNNING',
        workerId,
        lockedAt: now,
        startedAt: now,
      }
    }).then(res => (res.count === 1 ? task : null))
  }

  async workerLoop(workerId: string){
    while(true){
      const task = await this.claimTask(workerId);

      if(!task){
        await sleep(2000);//idle backoff
        continue;
      }

      try{
        // scrape HTML
        const payload = await scrapeUrl(task.url);

        // save raw
        await this.saveRaw(task.id, payload);

        //parse
        const parsed = await parsePayload(payload)

        // 🔥 your existing pipeline
        await this.processParsedResult(
          task.id,
          parsed.retailerId,
          parsed.externalId,
          parsed.title,
          parsed.price,
          parsed.inStock,
          parsed.url,
          parsed.sku,
        )
      } catch (err:any) {
        // await this.finishTask(task.id, false, err.message)
        logError('WORKER', 'Worker execution failed', {
          taskId: task.id,
          error: err.message,
        });
      }
    }
  }
}
