import Link from 'next/link';
import { dealerConfig } from '@/config/dealer';

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="container-pad grid gap-3 py-8 text-sm md:grid-cols-3">
        <div>
          <p className="font-semibold">{dealerConfig.dealerName}</p>
          <p>{dealerConfig.address}</p>
          <p>{dealerConfig.hours}</p>
        </div>
        <div>
          <p>Phone: {dealerConfig.phone}</p>
          <p>Email: {dealerConfig.email}</p>
        </div>
        <div className="flex flex-col gap-1">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
