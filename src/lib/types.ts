import { VehicleStatus } from '@prisma/client';

export type VehicleInput = {
  make: string;
  model: string;
  trim?: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  transmission: string;
  bodyType: string;
  engine?: string;
  power?: string;
  color?: string;
  description: string;
  features: string[];
  images: string[];
  status: VehicleStatus;
};
