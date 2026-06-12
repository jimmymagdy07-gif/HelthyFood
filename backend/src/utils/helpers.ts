import { prisma } from '../lib/prisma';

export const generateOrderNumber = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await prisma.order.count();
  const seq = String(count + 1).padStart(4, '0');
  return `NR-${year}-${seq}`;
};

export const calcDeliveryFee = (city: string, hasCold: boolean): number => {
  const cairoRegex = /قاهر|جيزة|cairo|giza/i;
  const alexRegex = /اسكندر|alexandria|alex/i;

  let base: number;
  if (cairoRegex.test(city)) {
    base = Number(process.env.DELIVERY_FEE_CAIRO ?? 25);
  } else if (alexRegex.test(city)) {
    base = Number(process.env.DELIVERY_FEE_ALEX ?? 35);
  } else {
    base = Number(process.env.DELIVERY_FEE_OTHER ?? 50);
  }

  const coldFee = hasCold ? Number(process.env.COLD_PACK_FEE ?? 20) : 0;
  return base + coldFee;
};

export const isFreeDelivery = (subtotal: number): boolean =>
  subtotal >= Number(process.env.FREE_DELIVERY_THRESHOLD ?? 300);

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .trim();

export const paginate = (page: number, limit: number) => ({
  skip: (page - 1) * limit,
  take: limit,
});
