import { dealerConfig } from '@/config/dealer';

export default function AboutPage() {
  return (
    <main className="container-pad py-10">
      <h1 className="text-3xl font-bold">About {dealerConfig.dealerName}</h1>
      <p className="mt-3 max-w-3xl text-slate-700">We started as a family dealership focused on transparent used car sales. Every vehicle is inspected before listing.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-4">Verified km and service history</div>
        <div className="rounded-xl border bg-white p-4">Warranty options and financing</div>
        <div className="rounded-xl border bg-white p-4">Fast transfer and registration support</div>
      </div>
    </main>
  );
}
