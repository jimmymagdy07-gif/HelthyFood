import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Super Admin
  const adminHash = await bcrypt.hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { phone: '01000000000' },
    update: {},
    create: {
      name: 'Super Admin',
      phone: '01000000000',
      email: 'admin@sahwhelw.com',
      passwordHash: adminHash,
      role: Role.SUPER_ADMIN,
      isVerified: true,
    },
  });
  console.log('✅ Admin created:', admin.email);

  // Categories
  const cats = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'protein-bars' },
      update: {},
      create: { name: 'بارات بروتين', nameEn: 'Protein Bars', slug: 'protein-bars' },
    }),
    prisma.category.upsert({
      where: { slug: 'cookies' },
      update: {},
      create: { name: 'بسكويت صحي', nameEn: 'Healthy Cookies', slug: 'cookies' },
    }),
    prisma.category.upsert({
      where: { slug: 'custard' },
      update: {},
      create: { name: 'كاسترد بروتين', nameEn: 'Protein Custard', slug: 'custard' },
    }),
    prisma.category.upsert({
      where: { slug: 'crepes' },
      update: {},
      create: { name: 'كريب أرز', nameEn: 'Rice Crepes', slug: 'crepes' },
    }),
  ]);
  console.log('✅ Categories created:', cats.length);

  // Products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { slug: 'protein-bar-chocolate' },
      update: {},
      create: {
        name: 'بروتين بار شوكولاتة',
        nameEn: 'Chocolate Protein Bar',
        slug: 'protein-bar-chocolate',
        description: 'بروتين بار طبيعي ١٠٠٪ من دقيق الأرز والبروتين الطبيعي — بدون سكر مضاف، بدون مواد حافظة',
        price: 45,
        comparePrice: 55,
        images: ['https://via.placeholder.com/400x400/E8D9BC/C4955A?text=Protein+Bar'],
        categoryId: cats[0].id,
        stock: 50,
        isFeatured: true,
        requiresCold: false,
        shelfLife: 30,
        weight: 60,
        calories: 185,
        protein: 20,
        carbs: 8,
        fat: 4,
        sugar: 2,
        fiber: 3,
        badge: 'الأكثر طلباً',
        tags: ['بروتين', 'شوكولاتة', 'لا سكر'],
      },
    }),
    prisma.product.upsert({
      where: { slug: 'protein-cookies-almond' },
      update: {},
      create: {
        name: 'بسكويت بروتين لوز وعسل',
        nameEn: 'Almond Honey Protein Cookies',
        slug: 'protein-cookies-almond',
        description: 'بسكويت طري ومقرمش، مصنوع بدقيق الأرز والعسل الطبيعي — وجبة خفيفة مثالية بعد التمرين',
        price: 55,
        images: ['https://via.placeholder.com/400x400/F0E6D2/C4955A?text=Cookies'],
        categoryId: cats[1].id,
        stock: 35,
        isFeatured: true,
        requiresCold: false,
        shelfLife: 21,
        weight: 120,
        calories: 220,
        protein: 15,
        carbs: 12,
        fat: 5,
        sugar: 3,
        badge: 'جديد',
        tags: ['بسكويت', 'لوز', 'عسل'],
      },
    }),
    prisma.product.upsert({
      where: { slug: 'protein-custard-vanilla' },
      update: {},
      create: {
        name: 'كاسترد بروتين فانيليا',
        nameEn: 'Vanilla Protein Custard',
        slug: 'protein-custard-vanilla',
        description: 'كاسترد كريمي مصنوع من جبنة القريش الطازجة والبيض — بروتين عالي وسعرات منخفضة',
        price: 35,
        images: ['https://via.placeholder.com/400x400/EDE0C8/C4955A?text=Custard'],
        categoryId: cats[2].id,
        stock: 20,
        isFeatured: true,
        requiresCold: true,
        shelfLife: 5,
        weight: 150,
        calories: 160,
        protein: 18,
        carbs: 6,
        fat: 3,
        badge: 'محدود',
        tags: ['كاسترد', 'فانيليا', 'مبرد'],
      },
    }),
    prisma.product.upsert({
      where: { slug: 'rice-crepe' },
      update: {},
      create: {
        name: 'كريب أرز صحي',
        nameEn: 'Healthy Rice Crepe',
        slug: 'rice-crepe',
        description: 'عيش كريب مصنوع من دقيق الأرز الطبيعي — خفيف، هش، مثالي لفطار الـ diet يومياً',
        price: 40,
        images: ['https://via.placeholder.com/400x400/F5EDE0/C4955A?text=Crepe'],
        categoryId: cats[3].id,
        stock: 40,
        isFeatured: false,
        requiresCold: false,
        shelfLife: 14,
        weight: 200,
        calories: 140,
        protein: 12,
        carbs: 18,
        fat: 2,
        badge: 'جديد',
        tags: ['كريب', 'أرز', 'فطار'],
      },
    }),
  ]);
  console.log('✅ Products created:', products.length);

  // Default Settings
  const settings = [
    { key: 'free_delivery_threshold', value: '300' },
    { key: 'cold_pack_fee', value: '20' },
    { key: 'delivery_fee_cairo', value: '25' },
    { key: 'delivery_fee_alex', value: '35' },
    { key: 'delivery_fee_other', value: '50' },
    { key: 'business_whatsapp', value: '+201000000000' },
    { key: 'business_name', value: 'صح وحلو' },
    { key: 'work_hours', value: 'السبت-الخميس: ١٠ص-١٠م | الجمعة: ٢م-١٠م' },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({ where: { key: s.key }, update: {}, create: s });
  }
  console.log('✅ Settings created:', settings.length);

  // Promo Code
  await prisma.promoCode.upsert({
    where: { code: 'SAHW20' },
    update: {},
    create: {
      code: 'SAHW20',
      discount: 20,
      isPercent: true,
      minOrder: 100,
      maxUses: 100,
      isActive: true,
    },
  });
  console.log('✅ Promo code SAHW20 created');

  console.log('\n🎉 Seeding complete!');
  console.log('📱 Admin login: phone=01000000000, password=Admin@123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
