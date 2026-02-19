import Link from 'next/link';
import { listVehicles } from '@/lib/vehicle';
import { VehicleCard } from '@/components/VehicleCard';
import { dealerConfig } from '@/config/dealer';
import { MobileStickyBar } from '@/components/MobileStickyBar';

export default async function HomePage() {
  const { vehicles } = await listVehicles({ pageSize: 3, status: 'available' });

  return (
    <main>
      <section className="container-pad py-12">
        <h1 className="text-4xl font-bold">Trusted Used Cars in {dealerConfig.city}</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Quality checked inventory, transparent pricing, and fast financing options.</p>
        <div className="mt-5 flex gap-3">
          <Link href="/inventory" className="rounded bg-slate-900 px-4 py-2 text-white">Browse inventory</Link>
          <Link href="/contact" className="rounded border px-4 py-2">Get in touch</Link>
        </div>
      </section>

      <section className="container-pad py-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Listings</h2>
          <Link href="/inventory" className="text-sm text-teal-700">View all</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
      </section>

      <section className="container-pad grid gap-4 py-8 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6"><h3 className="font-semibold">4.9/5 Customer Rating</h3><p className="text-sm text-slate-600">200+ verified Google reviews.</p></div>
        <div className="rounded-xl border bg-white p-6"><h3 className="font-semibold">Warranty Included</h3><p className="text-sm text-slate-600">Up to 24 months on selected vehicles.</p></div>
        <div className="rounded-xl border bg-white p-6"><h3 className="font-semibold">Finance & Trade-In</h3><p className="text-sm text-slate-600">Flexible plans and fast approval.</p></div>
      </section>

      <section className="container-pad py-8">
        <div className="rounded-xl bg-slate-900 p-8 text-white">
          <h3 className="text-2xl font-semibold">Need help choosing a car?</h3>
          <p className="mt-2">Call us now and we will find your perfect match.</p>
        </div>
      </section>
      <MobileStickyBar />
    </main>
  );
}
