import { dealerConfig } from '@/config/dealer';

export function MobileStickyBar({ vehicleText }: { vehicleText?: string }) {
  const message = encodeURIComponent(`Hello, I am interested in ${vehicleText ?? 'a vehicle listed on your site'}.`);
  const wa = `https://wa.me/${dealerConfig.whatsapp.replace(/\D/g, '')}?text=${message}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t bg-white p-3 md:hidden">
      <div className="flex gap-2">
        <a href={`tel:${dealerConfig.phone}`} className="flex-1 rounded bg-slate-900 py-2 text-center text-white">
          Call
        </a>
        <a href={wa} target="_blank" className="flex-1 rounded bg-green-600 py-2 text-center text-white" rel="noreferrer">
          WhatsApp
        </a>
      </div>
    </div>
  );
}
