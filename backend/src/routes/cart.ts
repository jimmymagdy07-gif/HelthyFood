import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

// GET /api/cart
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const items = await prisma.cartItem.findMany({
    where: { userId: req.user!.id },
    include: { product: { select: { id: true, name: true, price: true, images: true, stock: true, requiresCold: true } } },
  });
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  res.json({ items, total });
});

// POST /api/cart/add
router.post('/add', async (req: AuthRequest, res: Response): Promise<void> => {
  const { productId, quantity = 1 } = req.body;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.isActive) { res.status(404).json({ error: 'المنتج غير متاح' }); return; }
  if (product.stock < quantity) { res.status(400).json({ error: 'الكمية غير متاحة في المخزون' }); return; }

  const item = await prisma.cartItem.upsert({
    where: { userId_productId: { userId: req.user!.id, productId } },
    update: { quantity: { increment: quantity } },
    create: { userId: req.user!.id, productId, quantity },
    include: { product: { select: { name: true, price: true, images: true } } },
  });
  res.json(item);
});

// PUT /api/cart/:itemId
router.put('/:itemId', async (req: AuthRequest, res: Response): Promise<void> => {
  const { quantity } = req.body;
  if (quantity < 1) { res.status(400).json({ error: 'الكمية يجب أن تكون 1 على الأقل' }); return; }

  const item = await prisma.cartItem.updateMany({
    where: { id: req.params.itemId, userId: req.user!.id },
    data: { quantity },
  });

  if (!item.count) { res.status(404).json({ error: 'العنصر غير موجود' }); return; }
  res.json({ success: true });
});

// DELETE /api/cart/:itemId
router.delete('/:itemId', async (req: AuthRequest, res: Response): Promise<void> => {
  await prisma.cartItem.deleteMany({
    where: { id: req.params.itemId, userId: req.user!.id },
  });
  res.json({ success: true });
});

// DELETE /api/cart (clear cart)
router.delete('/', async (req: AuthRequest, res: Response): Promise<void> => {
  await prisma.cartItem.deleteMany({ where: { userId: req.user!.id } });
  res.json({ success: true });
});

export default router;
