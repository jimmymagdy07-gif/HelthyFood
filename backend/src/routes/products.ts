import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { paginate } from '../utils/helpers';

const router = Router();

// GET /api/products
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = '1', limit = '12', category, search, featured } = req.query;
    const p = parseInt(page as string);
    const l = parseInt(limit as string);

    const where: Record<string, unknown> = { isActive: true };
    if (category) where.category = { slug: category };
    if (featured === 'true') where.isFeatured = true;
    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { nameEn: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: { select: { name: true, slug: true } } },
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        ...paginate(p, l),
      }),
      prisma.product.count({ where }),
    ]);

    res.json({ products, total, page: p, pages: Math.ceil(total / l) });
  } catch {
    res.status(500).json({ error: 'خطأ في جلب المنتجات' });
  }
});

// GET /api/products/featured
router.get('/featured', async (_req: Request, res: Response): Promise<void> => {
  const products = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    include: { category: { select: { name: true, slug: true } } },
    take: 4,
  });
  res.json(products);
});

// GET /api/products/search
router.get('/search', async (req: Request, res: Response): Promise<void> => {
  const { q } = req.query;
  if (!q) { res.json([]); return; }

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      OR: [
        { name: { contains: q as string, mode: 'insensitive' } },
        { nameEn: { contains: q as string, mode: 'insensitive' } },
        { tags: { has: q as string } },
      ],
    },
    take: 10,
    select: { id: true, name: true, slug: true, price: true, images: true },
  });
  res.json(products);
});

// GET /api/products/:slug
router.get('/:slug', async (req: Request, res: Response): Promise<void> => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug, isActive: true },
    include: {
      category: true,
      reviews: {
        where: { isVisible: true },
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
    },
  });

  if (!product) { res.status(404).json({ error: 'المنتج غير موجود' }); return; }

  const avgRating = product.reviews.length
    ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
    : 0;

  res.json({ ...product, avgRating });
});

export default router;
