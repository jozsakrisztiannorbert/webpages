import { VehicleStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { VehicleInput } from '@/lib/types';

type FilterParams = {
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: VehicleStatus;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'mileage_asc';
  page?: number;
  pageSize?: number;
};

export async function listVehicles(params: FilterParams = {}) {
  const { query, minPrice, maxPrice, status, sort = 'newest', page = 1, pageSize = 9 } = params;
  const where = {
    AND: [
      query
        ? {
            OR: [
              { make: { contains: query } },
              { model: { contains: query } },
              { bodyType: { contains: query } }
            ]
          }
        : {},
      minPrice ? { price: { gte: minPrice } } : {},
      maxPrice ? { price: { lte: maxPrice } } : {},
      status ? { status } : {}
    ]
  };

  const orderBy =
    sort === 'price_asc'
      ? { price: 'asc' }
      : sort === 'price_desc'
        ? { price: 'desc' }
        : sort === 'mileage_asc'
          ? { mileage: 'asc' }
          : { createdAt: 'desc' };

  const [vehicles, total] = await Promise.all([
    prisma.vehicle.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize
    }),
    prisma.vehicle.count({ where })
  ]);

  return { vehicles, total, page, pageSize, pages: Math.ceil(total / pageSize) };
}

export async function getVehicleById(id: string) {
  return prisma.vehicle.findUnique({ where: { id } });
}

export async function createVehicle(input: VehicleInput) {
  return prisma.vehicle.create({ data: input as never });
}

export async function updateVehicle(id: string, input: VehicleInput) {
  return prisma.vehicle.update({ where: { id }, data: input as never });
}

export async function deleteVehicle(id: string) {
  return prisma.vehicle.delete({ where: { id } });
}
