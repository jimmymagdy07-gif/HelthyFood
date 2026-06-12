import { Router, Response } from 'express';
import { prisma } from '../../lib/prisma';
import { AuthRequest } from '../../middleware/auth';
import { paginate } from '../../utils/helpers';

const router = Router();

// GET /api/admin/customers
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const { page = '1', limit = '20', search } = req.query;
  const p = parseInt(page as string);
  const l = parseInt(limit as string);

  const where: Record<string, unknown> = { role: 'CUSTOMER' };
  if (search) {
    where.OR = [
      { name: { contains: search as string, mode: 'insensitive' } },
      { phone: { contains: search as string } },
      { email: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const [customers, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true, name: true, phone: true, email: true, city: true, createdAt: true,
        _count: { select: { orders: true } },
        orders: { select: { total: true, paymentStatus: true } },
      },
      orderBy: { createdAt: 'desc' },
      ...paginate(p, l),
    }),
    prisma.user.count({ where }),
  ]);

  const enriched = customers.map((c) => ({
    ...c,
    totalOrders: c._count.orders,
    totalSpent: c.orders.filter((o) => o.paymentStatus === 'PAID').reduce((s, o) => s + o.total, 0),
    orders: undefined,
    _count: undefined,
  }));

  res.json({ customers: enriched, total, page: p, pages: Math.ceil(total / l) });
});

// GET /api/admin/customers/:id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const customer = await prisma.user.findUnique({
    where: { id: req.params.id },
    include: {
      orders: { orderBy: { createdAt: 'desc' }, include: { items: true } },
      reviews: { include: { product: { select: { name: true } } } },
    },
  });
  if (!customer) { res.status(404).json({ error: 'العميل غير موجود' }); return; }
  res.json(customer);
});

// PUT /api/admin/customers/:id/note
router.put('/:id/note', async (req: AuthRequest, res: Response): Promise<void> => {
  const { note } = req.body;
  const customer = await prisma.user.update({
    where: { id: req.params.id },
    data: { adminNote: note },
    select: { id: true, adminNote: true },
  });
  res.json(customer);
});

export default router;
