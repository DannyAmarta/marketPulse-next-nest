import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { UserModule } from './user/user.module';
import { HealthResolver } from './health.resolver';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { AnalyticModule } from './analytic/analytic.module';
import { CatalogModule } from './catalog/catalog.module';
import { ScrapeModule } from './scrape/scrape.module';
import { MappingModule } from './mapping/mapping.module';
import { BillingModule } from './billing/billing.module';
import { PriceModule } from './price/price.module';
import { MappingModule } from './mapping/mapping.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), "src/graphql/schema.gql"),
      context: ({ req, res }) => ({req, res})
    }),
    UserModule,
    AuthModule,
    SubscriptionModule,
    AnalyticModule,
    CatalogModule,
    ScrapeModule,
    MappingModule,
    PriceModule,
    BillingModule,
  ],
  controllers: [AppController],
  providers: [AppService, HealthResolver],
})
export class AppModule {}

