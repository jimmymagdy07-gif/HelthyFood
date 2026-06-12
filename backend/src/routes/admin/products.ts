import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { AuthRequest } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { slugify, paginate } from '../../utils/helpers';

const router = Router();

const productSchema = z.object({
  name: z.string().min(2),
  nameEn: z.string().optional(),
  description: z.string().min(10),
  price: z.number().positive(),
  comparePrice: z.number().optional(),
  images: z.array(z.string()).default([]),
  categoryId: z.string(),
  stock: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  requiresCold: z.boolean().default(false),
  shelfLife: z.number().int().positive().default(7),
  weight: z.number().optional(),
  calories: z.number().optional(),
  protein: z.number().optional(),
  carbs: z.number().optional(),
  fat: z.number().optional(),
  sugar: z.number().optional(),
  fiber: z.number().optional(),
  tags: z.array(z.string()).default([]),
  badge: z.string().optional(),
});

// GET /api/admin/products
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const { page = '1', limit = '20', search, category } = req.query;
  const p = parseInt(page as string);
  const l = parseInt(limit as string);

  const where: Record<string, unknown> = {};
  if (category) where.categoryId = category;
  if (search) {
    where.OR = [
      { name: { contains: search as string, mode: 'insensitive' } },
      { slug: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
      ...paginate(p, l),
    }),
    prisma.product.count({ where }),
  ]);

  res.json({ products, total, page: p, pages: Math.ceil(total / l) });
});

// POST /api/admin/products
router.post('/', validate(productSchema), async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, ...rest } = req.body;
  const slug = slugify(name);

  const exists = await prisma.product.findUnique({ where: { slug } });
  const finalSlug = exists ? `${slug}-${Date.now()}` : slug;

  const product = await prisma.product.create({ data: { name, slug: finalSlug, ...rest } });
  res.status(201).json(product);
});

// PUT /api/admin/products/:id
router.put('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const product = await prisma.product.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(product);
});

// PUT /api/admin/products/:id/stock
router.put('/:id/stock', async (req: AuthRequest, res: Response): Promise<void> => {
  const { stock } = req.body;
  if (typeof stock !== 'number' || stock < 0) {
    res.status(400).json({ error: 'كمية غير صحيحة' }); return;
  }
  const product = await prisma.product.update({ where: { id: req.params.id }, data: { stock } });
  res.json(product);
});

// DELETE /api/admin/products/:id
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  await prisma.product.update({ where: { id: req.params.id }, data: { isActive: false } });
  res.json({ success: true });
});

export default router;
