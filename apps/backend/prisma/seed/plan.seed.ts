import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


async function seed() {
    await prisma.plan.createMany({
        data: [
            {
                name: 'Free',
                price: 0,
                interval: 'MONTHLY',
                features: {
                    alerts: 3,
                    realtime: false,
                    api: false,
                    forecast: false,
                    maxProducts: 50,
                },
            },
            {
                name: 'Pro',
                price: 29,
                interval: 'MONTHLY',
                features: {
                    alerts: 50,
                    realtime: true,
                    api: false,
                    forecast: false,
                    maxProducts: 1000,
                },
            },
            {
                name: 'Enterprise',
                price: 499,
                interval: 'YEARLY',
                features: {
                    alerts: 1000,
                    realtime: true,
                    api: true,
                    forecast: true,
                    maxProducts: 100000,
                    bulkExport: true,
                },
            },
        ],
    });
}


seed();
// npx prisma db seed