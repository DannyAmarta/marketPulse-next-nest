import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit{
    async onModuleInit() {
        await this.$connect();

        // 1️⃣ ensure column exists
        await this.$executeRawUnsafe(`
            ALTER TABLE "catalog"."Product"
            ADD COLUMN IF NOT EXISTS search_vector tsvector;
        `);

        // 2️⃣ ensure function exists
        await this.$executeRawUnsafe(`
            CREATE OR REPLACE FUNCTION catalog.product_search_trigger() RETURNS trigger AS $$
            begin
            new.search_vector :=
                setweight(to_tsvector('simple', coalesce(new.name,'')), 'A') ||
                setweight(to_tsvector('simple', coalesce(new.brand,'')), 'B');
            return new;
            end
            $$ LANGUAGE plpgsql;
        `);

        // 3️⃣ ensure trigger exists
        await this.$executeRawUnsafe(`
            DO $$
            BEGIN
            IF NOT EXISTS (
                SELECT 1 FROM pg_trigger WHERE tgname = 'product_search_update'
            ) THEN
                CREATE TRIGGER product_search_update
                BEFORE INSERT OR UPDATE ON "catalog"."Product"
                FOR EACH ROW EXECUTE FUNCTION catalog.product_search_trigger();
            END IF;
            END
            $$;
        `);

        // 4️⃣ ensure GIN index exists
        await this.$executeRawUnsafe(`
            DO $$
            BEGIN
            IF NOT EXISTS (
                SELECT 1 FROM pg_indexes 
                WHERE indexname = 'product_search_idx'
            ) THEN
                CREATE INDEX product_search_idx
                ON "catalog"."Product"
                USING GIN(search_vector);
            END IF;
            END
            $$;
        `);

        // 5️⃣ ensure category index exists
        await this.$executeRawUnsafe(`
            DO $$
            BEGIN
            IF NOT EXISTS (
                SELECT 1 FROM pg_indexes 
                WHERE indexname = 'product_category_idx'
            ) THEN
                CREATE INDEX product_category_idx
                ON "catalog"."Product"(categoryId);
            END IF;
            END
            $$;
        `);
    }
}

//UPDATE "catalog"."Product"
// SET search_vector =
//   setweight(to_tsvector('simple', coalesce(name,'')), 'A') ||
//   setweight(to_tsvector('simple', coalesce(brand,'')), 'B');
