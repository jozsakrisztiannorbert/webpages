import { dealerConfig } from '@/config/dealer';

export async function sendLeadNotification(payload: {
  name: string;
  phone: string;
  email?: string;
  message: string;
  sourcePage: string;
  vehicleId?: string;
}) {
  console.log(`[DEV NOTIFY] New lead for ${dealerConfig.dealerName}`, payload);
  // Replace with email provider integration in production.
}
