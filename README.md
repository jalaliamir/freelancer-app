## فرانت‌اند پلتفرم فریلنسری (React + Vite)

این پوشه شامل فرانت‌اند پروژه دمو پلتفرم فریلنسری است. هدف، نمایش الگوهای تمیز UI با React، مدیریت وضعیت سروری با React Query، مسیربندی با React Router و استایل‌دهی با Tailwind است. این بخش برای محیط تولید طراحی نشده است.

### تکنولوژی‌ها

- React (Vite)
- Tailwind CSS
- React Router
- React Query
- Axios

### ساختار پوشه‌ها (خلاصه)

- `src/pages/`: صفحات اصلی مانند `Home`, `Projects`, `Proposals`, داشبورد نقش‌ها
- `src/features/`: ماژول‌های فیچر-محور (authentication, projects, proposals, admin, freelancer, owner)
- `src/ui/`: کامپوننت‌های UI قابل‌استفاده‌مجدد (Table, Modal, Inputs, Sidebar, ...)
- `src/services/`: سرویس‌های HTTP (axios) برای ارتباط با بک‌اند
- `src/hooks/`: هوک‌های سفارشی مشترک
- `public/`: دارایی‌های استاتیک

### پیش‌نیازها

- Node.js 18+
- بک‌اند در حال اجرا (پروژه خواهر: `freelnacer-ap-backend`)

### راه‌اندازی

```bash
cd freelnacer-app-frontend
npm install
```

فایل محیطی Vite را تنظیم کنید:

```bash
# .env.local
VITE_API_URL=http://localhost:5000/api
```

### اسکریپت‌ها

- `npm run dev`: اجرای توسعه با Vite
- `npm run build`: بیلد تولید
- `npm run preview`: پیش‌نمایش خروجی بیلد

### پیکربندی مهم

- `VITE_API_URL`: آدرس API بک‌اند. برای توسعه معمولاً `http://localhost:5000/api` است.

### نقش‌ها و مسیرها

- Admin: `/admin`
- Owner (کارفرما): `/owner`
- Freelancer: `/freelancer`

### ویژگی‌های رابط کاربری

- داشبورد نقش‌ها با مسیرهای محافظت‌شده
- مدیریت پروژه‌ها (ایجاد/ویرایش/حذف/تغییر وضعیت) برای کارفرما
- ارسال و مدیریت پیشنهادها برای فریلنسر
- مدیریت کاربران و بررسی‌ها برای ادمین
- حالت تاریک، طراحی واکنش‌گرا، و اجزای قابل‌استفاده‌مجدد

### نکات

- این پروژه آموزشی/آزمایشگاهی است و برای تولید مناسب نیست.
- برای تست API می‌توانید از کالکشن Postman در ریشه مخزن استفاده کنید.

### لایسنس

MIT

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
