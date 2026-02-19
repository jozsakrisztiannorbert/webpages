import Link from 'next/link';
import { listVehicles } from '@/lib/vehicle';
import { VehicleCard } from '@/components/VehicleCard';

export default async function InventoryPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const page = Number(searchParams.page || 1);
  const { vehicles, pages } = await listVehicles({
    query: searchParams.q,
    minPrice: searchParams.min ? Number(searchParams.min) : undefined,
    maxPrice: searchParams.max ? Number(searchParams.max) : undefined,
    sort: (searchParams.sort as 'newest' | 'price_asc' | 'price_desc' | 'mileage_asc') || 'newest',
    page
  });

  return (
    <main className="container-pad py-8">
      <h1 className="mb-4 text-3xl font-bold">Inventory</h1>
      <form className="mb-6 grid gap-3 rounded-xl border bg-white p-4 md:grid-cols-5">
        <input name="q" placeholder="Search make/model" className="rounded border p-2" defaultValue={searchParams.q} />
        <input name="min" placeholder="Min price" className="rounded border p-2" defaultValue={searchParams.min} />
        <input name="max" placeholder="Max price" className="rounded border p-2" defaultValue={searchParams.max} />
        <select name="sort" className="rounded border p-2" defaultValue={searchParams.sort || 'newest'}>
          <option value="newest">Newest</option><option value="price_asc">Price ↑</option><option value="price_desc">Price ↓</option><option value="mileage_asc">Mileage ↑</option>
        </select>
        <button className="rounded bg-slate-900 px-3 text-white">Apply</button>
      </form>
      <div className="grid gap-4 md:grid-cols-3">{vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}</div>
      <div className="mt-6 flex gap-2">
        {Array.from({ length: pages }).map((_, i) => (
          <Link key={i} href={`/inventory?page=${i + 1}`} className={`rounded border px-3 py-1 ${page === i + 1 ? 'bg-slate-900 text-white' : ''}`}>
            {i + 1}
          </Link>
        ))}
      </div>
    </main>
  );
}
