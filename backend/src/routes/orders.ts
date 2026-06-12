import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { generateOrderNumber, calcDeliveryFee, isFreeDelivery } from '../utils/helpers';
import { sendOrderConfirmation } from '../services/whatsapp';

const router = Router();
router.use(requireAuth);

const createOrderSchema = z.object({
  deliveryName: z.string().min(2),
  deliveryPhone: z.string().regex(/^01[0125][0-9]{8}$/),
  deliveryAddress: z.string().min(5),
  deliveryCity: z.string().min(2),
  deliveryNotes: z.string().optional(),
  paymentMethod: z.enum(['paymob', 'vodafone_cash', 'cod']),
  promoCode: z.string().optional(),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().int().min(1),
  })).min(1),
});

// POST /api/orders
router.post('/', validate(createOrderSchema), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { deliveryName, deliveryPhone, deliveryAddress, deliveryCity, deliveryNotes, paymentMethod, promoCode, items } = req.body;

    // Validate products & stock
    const productIds = items.map((i: { productId: string }) => i.productId);
    const products = await prisma.product.findMany({ where: { id: { in: productIds }, isActive: true } });

    if (products.length !== productIds.length) {
      res.status(400).json({ error: 'بعض المنتجات غير متاحة' }); return;
    }

    // Build order items
    const orderItems = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find((p) => p.id === item.productId)!;
      if (product.stock < item.quantity) throw new Error(`المخزون غير كافٍ: ${product.name}`);
      return { productId: product.id, name: product.name, price: product.price, quantity: item.quantity };
    });

    const hasColdItems = products.some((p) => p.requiresCold);
    const subtotal = orderItems.reduce((s: number, i: { price: number; quantity: number }) => s + i.price * i.quantity, 0);

    // Promo code check
    let discount = 0;
    if (promoCode) {
      const promo = await prisma.promoCode.findUnique({ where: { code: promoCode.toUpperCase(), isActive: true } });
      if (promo && (!promo.minOrder || subtotal >= promo.minOrder) && (!promo.expiresAt || promo.expiresAt > new Date()) && (!promo.maxUses || promo.usedCount < promo.maxUses)) {
        discount = promo.isPercent ? subtotal * (promo.discount / 100) : promo.discount;
        await prisma.promoCode.update({ where: { id: promo.id }, data: { usedCount: { increment: 1 } } });
      }
    }

    const deliveryFee = isFreeDelivery(subtotal - discount) ? 0 : calcDeliveryFee(deliveryCity, hasColdItems);
    const coldPackFee = hasColdItems ? Number(process.env.COLD_PACK_FEE ?? 20) : 0;
    const total = subtotal - discount + deliveryFee + coldPackFee;

    const orderNumber = await generateOrderNumber();
    const order = await prisma.order.create({
      data: {
        orderNumber, userId: req.user!.id,
        subtotal, deliveryFee, discount, coldPackFee, total,
        deliveryName, deliveryPhone, deliveryAddress, deliveryCity, deliveryNotes,
        paymentMethod, hasColdItems, promoCode,
        estimatedAt: new Date(Date.now() + 6 * 60 * 60 * 1000),
        items: { create: orderItems },
      },
      include: { items: true },
    });

    // Deduct stock
    for (const item of orderItems) {
      await prisma.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
    }

    // Clear cart
    await prisma.cartItem.deleteMany({ where: { userId: req.user!.id } });

    // Send WhatsApp if COD or free
    if (paymentMethod === 'cod') {
      await prisma.order.update({ where: { id: order.id }, data: { status: 'CONFIRMED', paymentStatus: 'UNPAID' } });
      sendOrderConfirmation({ ...order, items: order.items }).catch(console.error);
    }

    res.status(201).json({ order, orderNumber });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'خطأ في إنشاء الطلب';
    res.status(400).json({ error: msg });
  }
});

// GET /api/orders
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user!.id },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json(orders);
});

// GET /api/orders/:id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findFirst({
    where: { id: req.params.id, userId: req.user!.id },
    include: { items: { include: { product: { select: { images: true } } } } },
  });
  if (!order) { res.status(404).json({ error: 'الطلب غير موجود' }); return; }
  res.json(order);
});

// POST /api/orders/:id/cancel
router.post('/:id/cancel', async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
  if (!order) { res.status(404).json({ error: 'الطلب غير موجود' }); return; }
  if (!['PENDING', 'CONFIRMED'].includes(order.status)) {
    res.status(400).json({ error: 'لا يمكن إلغاء الطلب في هذه المرحلة' }); return;
  }

  await prisma.order.update({ where: { id: order.id }, data: { status: 'CANCELLED' } });

  // Restore stock
  const items = await prisma.orderItem.findMany({ where: { orderId: order.id } });
  for (const item of items) {
    await prisma.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
  }

  res.json({ success: true });
});

export default router;
