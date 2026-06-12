import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// POST /api/promo/validate
router.post('/validate', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const { code, subtotal } = req.body;
  if (!code) { res.status(400).json({ error: 'يرجى إدخال كود الخصم' }); return; }

  const promo = await prisma.promoCode.findUnique({
    where: { code: (code as string).toUpperCase() },
  });

  if (!promo || !promo.isActive) {
    res.status(404).json({ error: 'كود الخصم غير صحيح أو منتهي' }); return;
  }
  if (promo.expiresAt && promo.expiresAt < new Date()) {
    res.status(400).json({ error: 'انتهت صلاحية كود الخصم' }); return;
  }
  if (promo.maxUses && promo.usedCount >= promo.maxUses) {
    res.status(400).json({ error: 'تم الوصول للحد الأقصى لاستخدام هذا الكود' }); return;
  }
  if (promo.minOrder && subtotal < promo.minOrder) {
    res.status(400).json({ error: `الحد الأدنى للطلب ${promo.minOrder} جنيه` }); return;
  }

  const discountAmount = promo.isPercent
    ? subtotal * (promo.discount / 100)
    : promo.discount;

  res.json({ valid: true, discount: discountAmount, code: promo.code, isPercent: promo.isPercent, value: promo.discount });
});

export default router;
