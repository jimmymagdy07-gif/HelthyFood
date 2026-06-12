import { Router, Response } from 'express';
import { prisma } from '../../lib/prisma';
import { AuthRequest } from '../../middleware/auth';
import { sendStatusUpdate } from '../../services/whatsapp';
import { paginate } from '../../utils/helpers';

const router = Router();

// GET /api/admin/orders
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const { page = '1', limit = '20', status, city, search, from, to } = req.query;

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (city) where.deliveryCity = { contains: city as string, mode: 'insensitive' };
  if (from || to) {
    where.createdAt = {};
    if (from) (where.createdAt as Record<string, Date>).gte = new Date(from as string);
    if (to) (where.createdAt as Record<string, Date>).lte = new Date(to as string);
  }
  if (search) {
    where.OR = [
      { orderNumber: { contains: search as string, mode: 'insensitive' } },
      { deliveryName: { contains: search as string, mode: 'insensitive' } },
      { deliveryPhone: { contains: search as string } },
    ];
  }

  const p = parseInt(page as string);
  const l = parseInt(limit as string);

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { name: true, phone: true } },
        items: { select: { name: true, quantity: true, price: true } },
      },
      orderBy: { createdAt: 'desc' },
      ...paginate(p, l),
    }),
    prisma.order.count({ where }),
  ]);

  res.json({ orders, total, page: p, pages: Math.ceil(total / l) });
});

// GET /api/admin/orders/:id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: {
      user: { select: { name: true, phone: true, email: true } },
      items: { include: { product: { select: { images: true } } } },
    },
  });
  if (!order) { res.status(404).json({ error: 'الطلب غير موجود' }); return; }
  res.json(order);
});

// PUT /api/admin/orders/:id/status
router.put('/:id/status', async (req: AuthRequest, res: Response): Promise<void> => {
  const { status } = req.body;
  const validStatuses = ['PENDING', 'CONFIRMED', 'PREPARING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'];
  if (!validStatuses.includes(status)) { res.status(400).json({ error: 'حالة غير صحيحة' }); return; }

  const order = await prisma.order.update({
    where: { id: req.params.id },
    data: {
      status,
      ...(status === 'DELIVERED' ? { deliveredAt: new Date() } : {}),
    },
  });

  sendStatusUpdate(order.deliveryPhone, order.orderNumber, status).catch(console.error);
  res.json(order);
});

// POST /api/admin/orders/:id/notify
router.post('/:id/notify', async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findUnique({ where: { id: req.params.id } });
  if (!order) { res.status(404).json({ error: 'الطلب غير موجود' }); return; }

  await sendStatusUpdate(order.deliveryPhone, order.orderNumber, order.status);
  await prisma.order.update({ where: { id: order.id }, data: { whatsappSent: true } });
  res.json({ success: true });
});

export default router;
