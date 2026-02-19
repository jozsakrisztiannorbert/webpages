import { PrismaClient, VehicleStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.lead.deleteMany();
  await prisma.vehicle.deleteMany();

  await prisma.vehicle.createMany({
    data: [
      {
        make: 'Volkswagen',
        model: 'Golf',
        trim: 'Comfortline',
        year: 2019,
        price: 14200,
        mileage: 98000,
        fuel: 'Diesel',
        transmission: 'Manual',
        bodyType: 'Hatchback',
        engine: '2.0 TDI',
        power: '150 HP',
        color: 'White',
        description: 'Well maintained Golf with full service history and one owner.',
        features: ['Navigation', 'Parking sensors', 'Heated seats'],
        images: ['https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200'],
        status: VehicleStatus.available
      },
      {
        make: 'BMW',
        model: '320d',
        trim: 'M Sport',
        year: 2020,
        price: 23800,
        mileage: 74000,
        fuel: 'Diesel',
        transmission: 'Automatic',
        bodyType: 'Sedan',
        engine: '2.0',
        power: '190 HP',
        color: 'Black',
        description: 'Sport package with premium interior and adaptive LED lights.',
        features: ['Lane assist', 'Cruise control', 'Leather seats'],
        images: ['https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200'],
        status: VehicleStatus.available
      },
      {
        make: 'Toyota',
        model: 'RAV4',
        trim: 'Hybrid',
        year: 2021,
        price: 29900,
        mileage: 45000,
        fuel: 'Hybrid',
        transmission: 'Automatic',
        bodyType: 'SUV',
        engine: '2.5',
        power: '218 HP',
        color: 'Silver',
        description: 'Efficient family SUV with large trunk and safety package.',
        features: ['360 Camera', 'Apple CarPlay', 'Blind spot monitor'],
        images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200'],
        status: VehicleStatus.reserved
      }
    ] as never
  });
}

main().finally(() => prisma.$disconnect());
