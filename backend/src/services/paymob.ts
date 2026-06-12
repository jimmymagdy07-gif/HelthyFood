import axios from 'axios';
import crypto from 'crypto';

const PAYMOB_BASE = 'https://accept.paymob.com/api';

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface BillingData {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
}

export const initPaymobPayment = async (
  orderId: string,
  amountEGP: number,
  items: OrderItem[],
  billing: BillingData
): Promise<string> => {
  // Step 1: Auth
  const authRes = await axios.post(`${PAYMOB_BASE}/auth/tokens`, {
    api_key: process.env.PAYMOB_API_KEY,
  });
  const token: string = authRes.data.token;

  // Step 2: Register Order
  const orderRes = await axios.post(`${PAYMOB_BASE}/ecommerce/orders`, {
    auth_token: token,
    delivery_needed: false,
    amount_cents: Math.round(amountEGP * 100),
    currency: 'EGP',
    merchant_order_id: orderId,
    items: items.map((i) => ({
      name: i.name,
      amount_cents: Math.round(i.price * 100),
      description: i.name,
      quantity: i.quantity,
    })),
  });
  const paymobOrderId: number = orderRes.data.id;

  // Step 3: Payment Key
  const nameParts = billing.name.split(' ');
  const keyRes = await axios.post(`${PAYMOB_BASE}/acceptance/payment_keys`, {
    auth_token: token,
    amount_cents: Math.round(amountEGP * 100),
    expiration: 3600,
    order_id: paymobOrderId,
    billing_data: {
      first_name: nameParts[0] ?? billing.name,
      last_name: nameParts[1] ?? 'N/A',
      phone_number: billing.phone,
      email: billing.email ?? 'na@na.com',
      apartment: 'NA',
      floor: 'NA',
      street: billing.address ?? 'NA',
      building: 'NA',
      shipping_method: 'NA',
      postal_code: 'NA',
      city: billing.city ?? 'Cairo',
      country: 'EG',
      state: billing.city ?? 'Cairo',
    },
    currency: 'EGP',
    integration_id: Number(process.env.PAYMOB_INTEGRATION_ID),
    lock_order_when_paid: true,
  });

  const paymentKey: string = keyRes.data.token;
  return `https://accept.paymob.com/api/acceptance/iframes/${process.env.PAYMOB_IFRAME_ID}?payment_token=${paymentKey}`;
};

export const verifyPaymobHmac = (body: Record<string, unknown>): boolean => {
  const hmacSecret = process.env.PAYMOB_HMAC_SECRET!;
  const obj = body.obj as Record<string, unknown>;

  const concatenated = [
    obj.amount_cents,
    obj.created_at,
    obj.currency,
    obj.error_occured,
    obj.has_parent_transaction,
    obj.id,
    obj.integration_id,
    obj.is_3d_secure,
    obj.is_auth,
    obj.is_capture,
    obj.is_refunded,
    obj.is_standalone_payment,
    obj.is_voided,
    obj.order,
    obj.owner,
    obj.pending,
    obj.source_data_pan,
    obj.source_data_sub_type,
    obj.source_data_type,
    obj.success,
  ].join('');

  const hmac = crypto
    .createHmac('sha512', hmacSecret)
    .update(concatenated)
    .digest('hex');

  return hmac === (body.hmac as string);
};
