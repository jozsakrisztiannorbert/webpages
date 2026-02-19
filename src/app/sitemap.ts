import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const vehicles = await prisma.vehicle.findMany({ select: { id: true, createdAt: true } });

  const staticRoutes = ['', '/inventory', '/about', '/contact', '/privacy', '/terms'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date()
  }));

  const vehicleRoutes = vehicles.map((vehicle) => ({
    url: `${base}/inventory/${vehicle.id}`,
    lastModified: vehicle.createdAt
  }));

  return [...staticRoutes, ...vehicleRoutes];
}
