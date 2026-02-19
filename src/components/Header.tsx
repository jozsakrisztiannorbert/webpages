import Link from 'next/link';
import { dealerConfig } from '@/config/dealer';

const links = [
  ['Home', '/'],
  ['Inventory', '/inventory'],
  ['About', '/about'],
  ['Contact', '/contact']
];

export function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container-pad flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold" style={{ color: dealerConfig.primaryColor }}>
          {dealerConfig.dealerName}
        </Link>
        <nav className="flex gap-4 text-sm font-medium">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-teal-700">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
