import { notFound } from 'next/navigation';
import { getVehicleById, listVehicles } from '@/lib/vehicle';
import { submitLead } from '@/app/actions';
import { VehicleCard } from '@/components/VehicleCard';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { dealerConfig } from '@/config/dealer';

export default async function VehiclePage({ params }: { params: { id: string } }) {
  const vehicle = await getVehicleById(params.id);
  if (!vehicle) return notFound();
  const similar = await listVehicles({ query: vehicle.make, pageSize: 3 });
  const images = vehicle.images as string[];
  const features = vehicle.features as string[];
  const vehicleText = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  const waMessage = encodeURIComponent(`Hi ${dealerConfig.dealerName}, I am interested in ${vehicleText} (${vehicle.id}).`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: vehicleText,
    brand: vehicle.make,
    model: vehicle.model,
    vehicleModelDate: vehicle.year,
    fuelType: vehicle.fuel,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: vehicle.mileage,
      unitCode: 'KMT'
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: vehicle.price,
      availability: 'https://schema.org/InStock'
    }
  };

  return (
    <main className="container-pad py-8 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-3xl font-bold">{vehicleText}</h1>
      <p className="mt-1 text-2xl font-semibold">€{vehicle.price.toLocaleString()}</p>
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <img src={images[0] || 'https://placehold.co/1200x700'} alt={vehicleText} className="h-80 w-full rounded-xl object-cover" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {images.slice(1).map((img) => <img key={img} src={img} alt={vehicleText} className="h-24 w-full rounded object-cover" />)}
          </div>
          <table className="w-full rounded-xl border bg-white text-sm"><tbody>
            <tr><td className="p-2 font-medium">Year</td><td>{vehicle.year}</td><td className="font-medium">Mileage</td><td>{vehicle.mileage.toLocaleString()} km</td></tr>
            <tr><td className="p-2 font-medium">Fuel</td><td>{vehicle.fuel}</td><td className="font-medium">Transmission</td><td>{vehicle.transmission}</td></tr>
            <tr><td className="p-2 font-medium">Body</td><td>{vehicle.bodyType}</td><td className="font-medium">Color</td><td>{vehicle.color || '-'}</td></tr>
          </tbody></table>
          <p className="rounded-xl border bg-white p-4">{vehicle.description}</p>
          <div className="rounded-xl border bg-white p-4"><h3 className="font-semibold">Features</h3><ul className="mt-2 list-disc pl-5">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
        </div>

        <aside className="space-y-3 rounded-xl border bg-white p-4 lg:sticky lg:top-4 lg:h-fit">
          <a href={`tel:${dealerConfig.phone}`} className="block rounded bg-slate-900 py-2 text-center text-white">Call</a>
          <a href={`https://wa.me/${dealerConfig.whatsapp.replace(/\D/g, '')}?text=${waMessage}`} className="block rounded bg-green-600 py-2 text-center text-white">WhatsApp</a>
          <a href="/contact" className="block rounded border py-2 text-center">Book viewing</a>
          <form action={submitLead} className="space-y-2 pt-2">
            <input type="hidden" name="sourcePage" value={`/inventory/${vehicle.id}`} />
            <input type="hidden" name="vehicleId" value={vehicle.id} />
            <input name="name" required placeholder="Name" className="w-full rounded border p-2" />
            <input name="phone" required placeholder="Phone" className="w-full rounded border p-2" />
            <input name="email" placeholder="Email" className="w-full rounded border p-2" />
            <textarea name="message" required placeholder="Request info about this car" className="w-full rounded border p-2" />
            <button className="w-full rounded bg-slate-900 py-2 text-white">Request info</button>
          </form>
        </aside>
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-semibold">Similar cars</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {similar.vehicles.filter((v) => v.id !== vehicle.id).slice(0, 3).map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </section>
      <MobileStickyBar vehicleText={vehicleText} />
    </main>
  );
}
