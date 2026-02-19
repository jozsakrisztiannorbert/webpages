import { VehicleStatus } from '@prisma/client';
import { VehicleInput } from '@/lib/types';

export function parseInventoryCsv(content: string): VehicleInput[] {
  const lines = content.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((header) => header.trim());

  return lines.slice(1).map((line) => {
    const values = splitCsvLine(line);
    const row = Object.fromEntries(headers.map((h, index) => [h, values[index] || '']));

    return {
      make: row.make,
      model: row.model,
      trim: row.trim || undefined,
      year: Number(row.year),
      price: Number(row.price),
      mileage: Number(row.mileage),
      fuel: row.fuel,
      transmission: row.transmission,
      bodyType: row.bodyType,
      engine: row.engine || undefined,
      power: row.power || undefined,
      color: row.color || undefined,
      description: row.description,
      features: row.features ? row.features.split('|').map((f) => f.trim()) : [],
      images: row.images ? row.images.split('|').map((i) => i.trim()) : [],
      status: (row.status || 'available') as VehicleStatus
    };
  });
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (const char of line) {
    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}
