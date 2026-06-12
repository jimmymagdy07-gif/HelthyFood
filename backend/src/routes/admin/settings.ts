import { Router, Response } from 'express';
import { prisma } from '../../lib/prisma';
import { AuthRequest } from '../../middleware/auth';

const router = Router();

router.get('/', async (_req: AuthRequest, res: Response): Promise<void> => {
  const settings = await prisma.setting.findMany();
  const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));
  res.json(map);
});

router.put('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const updates = req.body as Record<string, string>;
  const ops = Object.entries(updates).map(([key, value]) =>
    prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } })
  );
  await Promise.all(ops);
  res.json({ success: true });
});

export default router;
