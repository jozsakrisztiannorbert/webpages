'use server';

import { revalidatePath } from 'next/cache';
import { VehicleStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { parseInventoryCsv } from '@/lib/csv';
import { sendLeadNotification } from '@/lib/notify';

function requireAdmin(password: string) {
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    throw new Error('Invalid admin password');
  }
}

export async function submitLead(formData: FormData) {
  const payload = {
    name: String(formData.get('name') || ''),
    phone: String(formData.get('phone') || ''),
    email: String(formData.get('email') || '') || undefined,
    message: String(formData.get('message') || ''),
    sourcePage: String(formData.get('sourcePage') || ''),
    vehicleId: String(formData.get('vehicleId') || '') || undefined
  };

  await prisma.lead.create({ data: payload });
  await sendLeadNotification(payload);
}

export async function saveVehicle(formData: FormData) {
  requireAdmin(String(formData.get('adminPassword') || ''));
  const id = String(formData.get('id') || '');
  const payload = {
    make: String(formData.get('make') || ''),
    model: String(formData.get('model') || ''),
    trim: String(formData.get('trim') || '') || undefined,
    year: Number(formData.get('year') || 0),
    price: Number(formData.get('price') || 0),
    mileage: Number(formData.get('mileage') || 0),
    fuel: String(formData.get('fuel') || ''),
    transmission: String(formData.get('transmission') || ''),
    bodyType: String(formData.get('bodyType') || ''),
    engine: String(formData.get('engine') || '') || undefined,
    power: String(formData.get('power') || '') || undefined,
    color: String(formData.get('color') || '') || undefined,
    description: String(formData.get('description') || ''),
    features: String(formData.get('features') || '').split(',').map((item) => item.trim()).filter(Boolean),
    images: String(formData.get('images') || '').split(',').map((item) => item.trim()).filter(Boolean),
    status: String(formData.get('status') || 'available') as VehicleStatus
  };

  if (id) {
    await prisma.vehicle.update({ where: { id }, data: payload as never });
  } else {
    await prisma.vehicle.create({ data: payload as never });
  }
  revalidatePath('/admin');
  revalidatePath('/inventory');
}

export async function deleteVehicleAction(formData: FormData) {
  requireAdmin(String(formData.get('adminPassword') || ''));
  const id = String(formData.get('id') || '');
  await prisma.vehicle.delete({ where: { id } });
  revalidatePath('/admin');
  revalidatePath('/inventory');
}

export async function importVehiclesAction(formData: FormData) {
  requireAdmin(String(formData.get('adminPassword') || ''));
  const csv = String(formData.get('csv') || '');
  const rows = parseInventoryCsv(csv);

  for (const row of rows) {
    await prisma.vehicle.create({ data: row as never });
  }

  revalidatePath('/admin');
  revalidatePath('/inventory');
}
