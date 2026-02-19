import { submitLead } from '@/app/actions';
import { dealerConfig } from '@/config/dealer';

export default function ContactPage() {
  return (
    <main className="container-pad py-10">
      <h1 className="text-3xl font-bold">Contact</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-2 rounded-xl border bg-white p-4">
          <p><strong>Address:</strong> {dealerConfig.address}</p>
          <p><strong>Hours:</strong> {dealerConfig.hours}</p>
          <p><strong>Phone:</strong> {dealerConfig.phone}</p>
          <p><strong>Email:</strong> {dealerConfig.email}</p>
          <p><strong>WhatsApp:</strong> {dealerConfig.whatsapp}</p>
          <iframe title="map" className="mt-3 h-72 w-full rounded" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(dealerConfig.address)}&z=15&output=embed`} />
        </div>
        <form action={submitLead} className="space-y-3 rounded-xl border bg-white p-4">
          <input type="hidden" name="sourcePage" value="/contact" />
          <input name="name" required placeholder="Name" className="w-full rounded border p-2" />
          <input name="phone" required placeholder="Phone" className="w-full rounded border p-2" />
          <input name="email" placeholder="Email" className="w-full rounded border p-2" />
          <textarea name="message" required placeholder="How can we help?" className="h-36 w-full rounded border p-2" />
          <button className="rounded bg-slate-900 px-4 py-2 text-white">Send message</button>
        </form>
      </div>
    </main>
  );
}
