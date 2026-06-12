import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);
const FROM = process.env.TWILIO_WHATSAPP_FROM ?? 'whatsapp:+14155238886';

const toEgyptWhatsApp = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const normalized = cleaned.startsWith('2') ? cleaned : `2${cleaned}`;
  return `whatsapp:+${normalized}`;
};

export const sendOrderConfirmation = async (order: {
  orderNumber: string;
  deliveryName: string;
  deliveryPhone: string;
  total: number;
  items: { name: string; quantity: number }[];
  estimatedAt?: Date | null;
}): Promise<void> => {
  const itemsList = order.items
    .map((i) => `• ${i.name} x${i.quantity}`)
    .join('\n');

  const eta = order.estimatedAt
    ? new Date(order.estimatedAt).toLocaleDateString('ar-EG')
    : 'سيتم التواصل معك قريباً';

  const msg = `
🎉 *تم تأكيد طلبك!*

رقم الطلب: *${order.orderNumber}*
الإجمالي: *${order.total} جنيه*

المنتجات:
${itemsList}

موعد التوصيل المتوقع: ${eta}

شكراً لثقتك في *صح وحلو* 🌿
للاستفسار: ${process.env.BUSINESS_WHATSAPP}
  `.trim();

  await client.messages.create({
    from: FROM,
    to: toEgyptWhatsApp(order.deliveryPhone),
    body: msg,
  });
};

export const sendStatusUpdate = async (
  phone: string,
  orderNumber: string,
  status: string
): Promise<void> => {
  const statusMessages: Record<string, string> = {
    CONFIRMED: `✅ تم تأكيد طلبك رقم *${orderNumber}* وبدأنا في تحضيره!`,
    PREPARING: `👩‍🍳 طلبك رقم *${orderNumber}* جاري التحضير الآن...`,
    SHIPPED: `🚀 طلبك رقم *${orderNumber}* في الطريق إليك! المندوب سيتصل بك قريباً.`,
    DELIVERED: `🎁 تم توصيل طلبك رقم *${orderNumber}* بنجاح!\nنتمنى تكون استمتعت بمنتجاتنا 💪`,
    CANCELLED: `❌ تم إلغاء طلبك رقم *${orderNumber}*.\nللاستفسار: ${process.env.BUSINESS_WHATSAPP}`,
  };

  const body = statusMessages[status];
  if (!body) return;

  await client.messages.create({ from: FROM, to: toEgyptWhatsApp(phone), body });
};

export const sendWelcome = async (name: string, phone: string): Promise<void> => {
  await client.messages.create({
    from: FROM,
    to: toEgyptWhatsApp(phone),
    body: `مرحباً ${name}! 👋\nأهلاً بك في *صح وحلو* — أكل حلو بدون ذنب! 🌿\nتسوق دلوقتي: ${process.env.FRONTEND_URL}`,
  });
};
