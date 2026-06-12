import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { initPaymobPayment, verifyPaymobHmac } from '../services/paymob';
import { sendOrderConfirmation } from '../services/whatsapp';

const router = Router();

// POST /api/payment/paymob/init
router.post('/paymob/init', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const { orderId } = req.body;
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: req.user!.id },
    include: { items: true },
  });

  if (!order) { res.status(404).json({ error: 'الطلب غير موجود' }); return; }
  if (order.paymentStatus === 'PAID') { res.status(400).json({ error: 'الطلب مدفوع بالفعل' }); return; }

  const iframeUrl = await initPaymobPayment(
    order.id,
    order.total,
    order.items.map((i) => ({ name: i.name, price: i.price, quantity: i.quantity })),
    { name: order.deliveryName, phone: order.deliveryPhone, city: order.deliveryCity }
  );

  res.json({ url: iframeUrl });
});

// POST /api/payment/paymob/webhook
router.post('/paymob/webhook', async (req: Request, res: Response): Promise<void> => {
  try {
    const isValid = verifyPaymobHmac(req.body);
    if (!isValid) { res.status(400).json({ error: 'Invalid HMAC' }); return; }

    const obj = req.body.obj;
    if (obj.success === true) {
      const order = await prisma.order.update({
        where: { id: obj.order.merchant_order_id },
        data: {
          paymentStatus: 'PAID',
          paymentRef: String(obj.id),
          status: 'CONFIRMED',
        },
        include: { items: true },
      });
      sendOrderConfirmation({ ...order, items: order.items }).catch(console.error);
    }

    res.json({ received: true });
  } catch {
    res.status(500).json({ error: 'Webhook error' });
  }
});

// GET /api/payment/:orderId/status
router.get('/:orderId/status', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findFirst({
    where: { id: req.params.orderId, userId: req.user!.id },
    select: { paymentStatus: true, status: true, orderNumber: true },
  });
  if (!order) { res.status(404).json({ error: 'الطلب غير موجود' }); return; }
  res.json(order);
});

export default router;
