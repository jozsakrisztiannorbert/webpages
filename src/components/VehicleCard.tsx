import Link from 'next/link';
import { Vehicle } from '@prisma/client';

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const images = vehicle.images as string[];
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <img src={images?.[0] || 'https://placehold.co/800x500'} alt={`${vehicle.make} ${vehicle.model}`} className="h-48 w-full object-cover" />
      <div className="space-y-2 p-4">
        <h3 className="text-lg font-semibold">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
        <p className="text-sm text-slate-600">{vehicle.mileage.toLocaleString()} km • {vehicle.transmission} • {vehicle.fuel}</p>
        <p className="text-xl font-bold">€{vehicle.price.toLocaleString()}</p>
        <Link href={`/inventory/${vehicle.id}`} className="inline-block rounded bg-slate-900 px-4 py-2 text-sm text-white">View details</Link>
      </div>
    </article>
  );
}
