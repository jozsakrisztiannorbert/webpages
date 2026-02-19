import { prisma } from '@/lib/prisma';
import { deleteVehicleAction, importVehiclesAction, saveVehicle } from '@/app/actions';

export default async function AdminPage() {
  const [vehicles, leads] = await Promise.all([
    prisma.vehicle.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, take: 50 })
  ]);

  return (
    <main className="container-pad space-y-8 py-8">
      <h1 className="text-3xl font-bold">Admin</h1>

      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 text-xl font-semibold">Add / Edit Vehicle</h2>
        <form action={saveVehicle} className="grid gap-2 md:grid-cols-2">
          {['id','make','model','trim','year','price','mileage','fuel','transmission','bodyType','engine','power','color','status'].map((field) => (
            <input key={field} name={field} placeholder={field} className="rounded border p-2" />
          ))}
          <textarea name="description" placeholder="description" className="rounded border p-2 md:col-span-2" />
          <input name="features" placeholder="feature1,feature2" className="rounded border p-2 md:col-span-2" />
          <input name="images" placeholder="https://... , https://..." className="rounded border p-2 md:col-span-2" />
          <input name="adminPassword" type="password" required placeholder="Admin password" className="rounded border p-2" />
          <button className="rounded bg-slate-900 p-2 text-white">Save vehicle</button>
        </form>
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 text-xl font-semibold">CSV Import</h2>
        <form action={importVehiclesAction} className="space-y-2">
          <textarea name="csv" required className="h-40 w-full rounded border p-2" placeholder="Paste CSV contents" />
          <input name="adminPassword" type="password" required placeholder="Admin password" className="rounded border p-2" />
          <button className="rounded bg-slate-900 px-4 py-2 text-white">Import CSV</button>
        </form>
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 text-xl font-semibold">Vehicles</h2>
        <div className="space-y-2">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="flex items-center justify-between rounded border p-2 text-sm">
              <span>{vehicle.year} {vehicle.make} {vehicle.model} - €{vehicle.price}</span>
              <form action={deleteVehicleAction} className="flex gap-2">
                <input type="hidden" name="id" value={vehicle.id} />
                <input name="adminPassword" type="password" required placeholder="password" className="rounded border px-2" />
                <button className="rounded bg-red-600 px-2 py-1 text-white">Delete</button>
              </form>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 text-xl font-semibold">Recent Leads</h2>
        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left"><th>Name</th><th>Phone</th><th>Email</th><th>Message</th><th>Source</th></tr></thead><tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-t"><td>{lead.name}</td><td>{lead.phone}</td><td>{lead.email || '-'}</td><td>{lead.message}</td><td>{lead.sourcePage}</td></tr>
          ))}
        </tbody></table></div>
      </section>
    </main>
  );
}
