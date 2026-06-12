import { Router, Response } from 'express';
import { prisma } from '../../lib/prisma';
import { AuthRequest } from '../../middleware/auth';

const router = Router();

// GET /api/admin/stats
router.get('/stats', async (_req: AuthRequest, res: Response): Promise<void> => {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart = new Date(todayStart.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

  const [
    totalRevenue, monthRevenue, lastMonthRevenue,
    todayOrders, weekOrders, totalOrders,
    pendingOrders, preparingOrders, shippedOrders, deliveredOrders,
    totalCustomers, weekCustomers,
    lowStockProducts,
  ] = await Promise.all([
    prisma.order.aggregate({ where: { paymentStatus: 'PAID' }, _sum: { total: true } }),
    prisma.order.aggregate({ where: { paymentStatus: 'PAID', createdAt: { gte: monthStart } }, _sum: { total: true } }),
    prisma.order.aggregate({ where: { paymentStatus: 'PAID', createdAt: { gte: lastMonthStart, lte: lastMonthEnd } }, _sum: { total: true } }),
    prisma.order.count({ where: { createdAt: { gte: todayStart } } }),
    prisma.order.count({ where: { createdAt: { gte: weekStart } } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.order.count({ where: { status: 'PREPARING' } }),
    prisma.order.count({ where: { status: 'SHIPPED' } }),
    prisma.order.count({ where: { status: 'DELIVERED' } }),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.user.count({ where: { role: 'CUSTOMER', createdAt: { gte: weekStart } } }),
    prisma.product.findMany({ where: { stock: { lte: 10 }, isActive: true }, select: { id: true, name: true, stock: true }, orderBy: { stock: 'asc' } }),
  ]);

  const monthRevenueVal = monthRevenue._sum.total ?? 0;
  const lastMonthRevenueVal = lastMonthRevenue._sum.total ?? 0;
  const revenueChange = lastMonthRevenueVal > 0
    ? ((monthRevenueVal - lastMonthRevenueVal) / lastMonthRevenueVal) * 100
    : 0;

  res.json({
    revenue: { total: totalRevenue._sum.total ?? 0, month: monthRevenueVal, change: Math.round(revenueChange) },
    orders: { today: todayOrders, week: weekOrders, total: totalOrders, pending: pendingOrders, preparing: preparingOrders, shipped: shippedOrders, delivered: deliveredOrders },
    customers: { total: totalCustomers, newThisWeek: weekCustomers },
    lowStock: lowStockProducts,
  });
});

// GET /api/admin/stats/revenue (last 30 days chart data)
router.get('/stats/revenue', async (_req: AuthRequest, res: Response): Promise<void> => {
  const days = 30;
  const data = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

    const [orders, revenue] = await Promise.all([
      prisma.order.count({ where: { createdAt: { gte: start, lt: end } } }),
      prisma.order.aggregate({ where: { paymentStatus: 'PAID', createdAt: { gte: start, lt: end } }, _sum: { total: true } }),
    ]);

    data.push({
      date: start.toISOString().split('T')[0],
      orders,
      revenue: revenue._sum.total ?? 0,
    });
  }

  res.json(data);
});

// GET /api/admin/stats/top-products
router.get('/stats/top-products', async (_req: AuthRequest, res: Response): Promise<void> => {
  const items = await prisma.orderItem.groupBy({
    by: ['productId', 'name'],
    _sum: { quantity: true, price: true },
    orderBy: { _sum: { quantity: 'desc' } },
    take: 8,
  });
  res.json(items);
});

export default router;
