# ☕ 2 Coffee - تطبيق مقهى مختص

تطبيق ويب احترافي لمقهى "2 Coffee" مبني بأحدث التقنيات، مصمم بتجربة مستخدم استثنائية تدعم RTL بالكامل.

## ✨ المميزات

- 🎨 **تصميم فاخر** - مستوحى من تطبيقات القهوة العالمية (Starbucks, %Arabica)
- 🌐 **دعم RTL كامل** - عربي أساسي مع خطوط Tajawal و Playfair Display
- 📱 **PWA جاهز** - قابل للتثبيت على الجوال مع Service Worker
- ⚡ **أداء عالي** - Lazy Loading, Code Splitting, Optimized Images
- ♿ **إمكانية وصول** - ARIA labels, Contrast ratios, Semantic HTML
- 🔔 **إشعارات فورية** - Web Push API + FCM
- 🔄 **Real-time** - تحديثات لحظية للطلبات عبر Supabase Realtime

## 🛠️ التقنيات المستخدمة

| الطبقة | التقنية |
|----------|---------|
| **Frontend** | React 18 + TypeScript + Vite |
| **Styling** | TailwindCSS 4 + shadcn/ui |
| **State** | Zustand (مع Persistence) |
| **Routing** | React Router v6 |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |
| **Backend** | Supabase (Auth + DB + Storage + Realtime) |
| **Notifications** | Web Push API + Firebase FCM |
| **Deployment** | Vercel + GitHub Actions |
| **PWA** | Service Worker + Manifest |

## 📁 هيكل المشروع

```
src/
├── components/
│   ├── ui/           # مكونات أساسية (Button, Card, Input, Badge, Skeleton, EmptyState)
│   ├── layout/       # Header, BottomNav, Layout wrappers
│   ├── product/      # ProductCard, ProductGrid, CategoryTabs
│   └── order/        # OrderCard, OrderStatus
├── pages/
│   ├── Welcome.tsx   # شاشة الترحيب مع أنيميشن
│   ├── Home.tsx      # الصفحة الرئيسية
│   ├── Favorites.tsx # المفضلة
│   ├── Points.tsx    # النقاط والمكافآت
│   └── Orders.tsx    # الطلبات مع تبويبات
├── lib/
│   ├── supabase.ts   # عميل Supabase
│   ├── utils.ts      # دوال مساعدة
│   └── mock-data.ts  # بيانات تجريبية
├── hooks/            # Custom React Hooks
├── store/            # Zustand Stores (Cart, Favorites, User, UI)
└── types/            # TypeScript Interfaces
```

## 🚀 البدء السريع

### 1. استنساخ المستودع
```bash
git clone https://github.com/BaraaZahabeia/2-coffee1.git
cd 2-coffee1
```

### 2. تثبيت التبعيات
```bash
npm install
```

### 3. إعداد متغيرات البيئة
أنشئ ملف `.env` في الجذر:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. تشغيل بيئة التطوير
```bash
npm run dev
```
التطبيق سيعمل على `http://localhost:5173`

### 5. البناء للإنتاج
```bash
npm run build
```

## 🗄️ إعداد قاعدة البيانات (Supabase)

### 1. إنشاء مشروع جديد في Supabase
- اذهب إلى [supabase.com](https://supabase.com)
- أنشئ مشروعاً جديداً
- انسخ `Project URL` و `Anon Key`

### 2. تشغيل Schema
- افتح **SQL Editor** في لوحة تحكم Supabase
- انسخ محتوى ملف `supabase-schema.sql` والصقه
- اضغط **Run**

### 3. إعداد Storage Buckets
في قسم **Storage**، أنشئ buckets:
| الاسم | نوع الوصول | الوصف |
|------|------------|-------|
| `product-images` | Public | صور المنتجات |
| `user-avatars` | Private | صور المستخدمين |

### 4. تفعيل Realtime
- اذهب إلى **Database > Replication**
- فعّل Realtime لجداول: `orders`, `order_items`, `profiles`

### 5. إعداد Auth Providers
في **Authentication > Providers**:
- فعّل **Email/Password**
- (اختياري) فعّل **Phone OTP** أو **OAuth** (Google, Apple)

## 🔔 إعداد الإشعارات المجانية

### خيار أ: Firebase Cloud Messaging (مجاني)

1. أنشئ مشروع في [Firebase Console](https://console.firebase.google.com)
2. أضف تطبيق ويب (Web App)
3. انسخ **Firebase Config**
4. في Supabase Edge Functions، أنشئ دالة لإرسال الإشعارات:

```typescript
// supabase/functions/send-notification/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { token, title, body, data } = await req.json()
  
  const response = await fetch('https://fcm.googleapis.com/fcm/send', {
    method: 'POST',
    headers: {
      'Authorization': `key=${Deno.env.get('FCM_SERVER_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to: token,
      notification: { title, body, icon: '/icon-192.png' },
      data,
    }),
  })
  
  return new Response(JSON.stringify(await response.json()))
})
```

5. أضف `FCM_SERVER_KEY` في Supabase Secrets

### خيار ب: OneSignal (Free Plan - 10,000 مشترك)

1. سجل في [OneSignal](https://onesignal.com)
2. أنشئ تطبيق Web Push
3. أضف SDK في `index.html`:
```html
<script src="https://cdn.onesignal.com/sdks/OneSignalSDK.js" async></script>
<script>
  window.OneSignal = window.OneSignal || [];
  OneSignal.push(() => {
    OneSignal.init({ appId: "YOUR_APP_ID" });
  });
</script>
```

## 📦 النشر على Vercel

### 1. ربط المستودع
```bash
# تأكد من رفع الكود على GitHub
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. استيراد في Vercel
- اذهب إلى [vercel.com](https://vercel.com)
- اضغط **Add New Project**
- اختر مستودع `2-coffee1`
- Vercel سيكتشف Vite تلقائياً

### 3. إضافة متغيرات البيئة
في إعدادات المشروع > Environment Variables:
```
VITE_SUPABASE_URL = https://fuabsfvdlntpwfacmekm.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. النشر التلقائي
كل push إلى `main` سيؤدي إلى نشر تلقائي!

## 📱 اختبار PWA

### على Chrome Desktop:
1. افتح DevTools (F12)
2. اذهب إلى **Application > Manifest**
3. اضغط **Install** للتثبيت

### على الجوال:
1. افتح الرابط في Chrome/Safari
2. اضغط قائمة المتصفح > **"إضافة للشاشة الرئيسية"** / **"Install App"**

## 🧪 الاختبارات

```bash
# تشغيل الاختبارات (إذا أضفت Vitest)
npm run test

# فحص الأنواع
npm run typecheck

# Линт
npm run lint
```

## 📝 نصائح التطوير

### إضافة منتج جديد:
```typescript
// في src/lib/mock-data.ts أو عبر Supabase Dashboard
{
  id: '17',
  name: 'منتج جديد',
  nameEn: 'New Product',
  description: 'وصف المنتج',
  descriptionEn: 'Product description',
  price: 25, // بالريال
  image: 'https://images.unsplash.com/...',
  categoryId: 'hot',
  isBestSeller: false,
  isAvailable: true,
}
```

### تخصيص الألوان:
عدّل `src/index.css` في قسم `@theme`:
```css
@theme {
  --color-warm-brown: #6F4E37;  /* اللون المميز */
  --color-cream-beige: #F5EFE6; /* خلفيات ثانوية */
  /* ... */
}
```

### إضافة صفحة جديدة:
1. أنشئ الملف في `src/pages/`
2. أضف Route في `src/App.tsx`
3. أضف عنصر في `BottomNav.tsx` إذا لزم

## 🔧 استكشاف الأخطاء

### مشاكل شائعة:

| المشكلة | الحل |
|----------|------|
| Tailwind لا يعمل | تأكد من `@import "tailwindcss"` في `index.css` |
| Supabase connection failed | تحقق من `.env` وصحة URL/Key |
| PWA لا يثبت | تأكد من HTTPS و وجود `manifest.json` و `sw.js` |
| RTL مكسور | تأكد من `dir="rtl"` في `index.html` |
| أنيميشن لا تعمل | تأكد من `framer-motion` وتغليف المكونات بـ `AnimatePresence` |

## 📄 الترخيص

MIT License - حر للاستخدام التجاري والشخصي.

## 🤝 المساهمة

1. Fork المستودع
2. أنشئ branch للميزة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للـ branch (`git push origin feature/amazing-feature`)
5. افتح Pull Request

## 📞 الدعم

- **Issues**: [GitHub Issues](https://github.com/BaraaZahabeia/2-coffee1/issues)
- **Email**: your-email@example.com

---

صُنع بـ ❤️ لفريق **2 Coffee** - حيث تلتقي كل فنجان قصة ☕