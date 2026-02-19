import { dealerConfig } from '@/config/dealer';

export default function PrivacyPage() {
  return <main className="container-pad py-10"><h1 className="text-3xl font-bold">Privacy Policy</h1><p className="mt-4">{dealerConfig.dealerName} collects contact details only to respond to inquiries and does not sell personal data.</p></main>;
}
