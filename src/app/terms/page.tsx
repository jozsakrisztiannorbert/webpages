import { dealerConfig } from '@/config/dealer';

export default function TermsPage() {
  return <main className="container-pad py-10"><h1 className="text-3xl font-bold">Terms & Conditions</h1><p className="mt-4">Listings are indicative and may change without notice. Please confirm specs and availability with {dealerConfig.dealerName}.</p></main>;
}
