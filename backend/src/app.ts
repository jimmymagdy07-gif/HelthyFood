import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

// Routes
import authRoutes from './routes/auth';
import productsRoutes from './routes/products';
import categoriesRoutes from './routes/categories';
import cartRoutes from './routes/cart';
import ordersRoutes from './routes/orders';
import paymentRoutes from './routes/payment';
import promoRoutes from './routes/promo';

// Admin Routes
import adminDashboard from './routes/admin/dashboard';
import adminOrders from './routes/admin/orders';
import adminProducts from './routes/admin/products';
import adminCustomers from './routes/admin/customers';
import adminPromos from './routes/admin/promos';
import adminSettings from './routes/admin/settings';

// Middleware
import { requireAuth, requireAdmin } from './middleware/auth';

const app = express();

// Security
app.use(helmet());
app.use(cors({
  origin: [
    process.env.FRONTEND_URL ?? 'http://localhost:5175',
    process.env.ADMIN_URL ?? 'http://localhost:5176',
  ],
  credentials: true,
}));

// Rate limiting
app.use('/api/auth/login', rateLimit({ windowMs: 60 * 1000, max: 5, message: { error: 'محاولات كثيرة، انتظر دقيقة' } }));
app.use('/api/auth/register', rateLimit({ windowMs: 60 * 1000, max: 3 }));
app.use('/api', rateLimit({ windowMs: 60 * 1000, max: 200 }));

// Parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok', brand: 'صح وحلو', ts: new Date().toISOString() }));

// Public API
app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/promo', promoRoutes);

// Admin API (protected)
app.use('/api/admin', requireAuth, requireAdmin, adminDashboard);
app.use('/api/admin/orders', requireAuth, requireAdmin, adminOrders);
app.use('/api/admin/products', requireAuth, requireAdmin, adminProducts);
app.use('/api/admin/customers', requireAuth, requireAdmin, adminCustomers);
app.use('/api/admin/promos', requireAuth, requireAdmin, adminPromos);
app.use('/api/admin/settings', requireAuth, requireAdmin, adminSettings);

// 404
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
