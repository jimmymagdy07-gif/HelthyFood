import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { AuthRequest } from '../../middleware/auth';
import { validate } from '../../middleware/validate';

const router = Router();

const promoSchema = z.object({
  code: z.string().min(3).max(20).toUpperCase(),
  discount: z.number().positive(),
  isPercent: z.boolean().default(true),
  minOrder: z.number().optional(),
  maxUses: z.number().int().optional(),
  expiresAt: z.string().optional(),
  isActive: z.boolean().default(true),
});

router.get('/', async (_req: AuthRequest, res: Response): Promise<void> => {
  const promos = await prisma.promoCode.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(promos);
});

router.post('/', validate(promoSchema), async (req: AuthRequest, res: Response): Promise<void> => {
  const data = { ...req.body, code: req.body.code.toUpperCase(), expiresAt: req.body.expiresAt ? new Date(req.body.expiresAt) : undefined };
  const promo = await prisma.promoCode.create({ data });
  res.status(201).json(promo);
});

router.put('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const promo = await prisma.promoCode.update({ where: { id: req.params.id }, data: req.body });
  res.json(promo);
});

router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  await prisma.promoCode.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

export default router;
