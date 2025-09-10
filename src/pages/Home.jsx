import { Link } from 'react-router-dom';
import useUser from '../features/authentication/useUser';

const ROLES = {
  ADMIN: '/admin',
  FREELANCER: '/freelancer',
  OWNER: '/owner',
};

function Home() {
  const { user } = useUser();
  const targetPath = ROLES[user?.role] || '/';

  return (
    <div className="min-h-screen bg-secondary-0">
      <div className="container xl:max-w-screen-lg px-4 py-10 md:py-14">
        {/* Hero */}
        <header className="text-center mb-10 md:mb-14">
          <h1 className="text-2xl md:text-3xl font-extrabold text-secondary-800 mb-3">
            پروژه نمونه پلتفرم فریلنسری (دفاعیه کارشناسی)
          </h1>
          <p className="text-secondary-600 max-w-2xl mx-auto">
            این وب‌اپ صرفاً برای نمایش مفاهیم طراحی فرانت‌اند، معماری بک‌اند و
            تعامل با پایگاه‌داده توسعه داده شده است.
          </p>
        </header>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2">
          {/* What you see */}
          <section className="bg-secondary-100 rounded-xl p-5 md:p-6">
            <h2 className="font-bold text-secondary-800 mb-3">
              آنچه در این دمو می‌بینید
            </h2>
            <ul className="list-disc pr-5 space-y-2 text-secondary-700">
              <li>ثبت و مدیریت پروژه‌ها توسط کارفرما</li>
              <li>ارسال پیشنهاد توسط فریلنسر</li>
              <li>داشبورد نقش‌ها (کارفرما، فریلنسر، ادمین)</li>
              <li>حالت تاریک و طراحی واکنش‌گرا</li>
            </ul>
          </section>

          {/* Tech stack */}
          <section className="bg-secondary-100 rounded-xl p-5 md:p-6">
            <h2 className="font-bold text-secondary-800 mb-3">
              فناوری‌های استفاده‌شده
            </h2>
            <ul className="list-disc pr-5 space-y-2 text-secondary-700">
              <li>
                Frontend: React, Vite, Tailwind, React Query, React Router
              </li>
              <li>Backend: Node.js, Express, MongoDB, Mongoose</li>
              <li>سایر: JWT/OTP (نمونه‌سازی), Axios</li>
            </ul>
          </section>

          {/* How to use */}
          <section className="bg-secondary-100 rounded-xl p-5 md:p-6">
            <h2 className="font-bold text-secondary-800 mb-3">
              نحوه استفاده سریع
            </h2>
            <ol className="list-decimal pr-5 space-y-2 text-secondary-700">
              <li>ثبت‌نام/ورود آزمایشی</li>
              <li>ایجاد پروژه (کارفرما)</li>
              <li>ارسال پیشنهاد (فریلنسر)</li>
              <li>بررسی و مدیریت (ادمین)</li>
            </ol>
          </section>

          {/* Educational goals */}
          <section className="bg-secondary-100 rounded-xl p-5 md:p-6">
            <h2 className="font-bold text-secondary-800 mb-3">هدف آموزشی</h2>
            <ul className="list-disc pr-5 space-y-2 text-secondary-700">
              <li>پیاده‌سازی معماری لایه‌ای</li>
              <li>مدیریت وضعیت با React Query</li>
              <li>اعتبارسنجی و مدیریت خطا</li>
              <li>طراحی UI واکنش‌گرا و حالت تاریک</li>
            </ul>
          </section>
        </div>

        {/* CTAs */}
        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link
            to={user ? `${targetPath}/projects` : '/auth'}
            className="btn btn--primary text-center"
          >
            شروع کنید
          </Link>
          <Link
            to={user ? `${targetPath}/projects` : '/auth'}
            className="btn btn--outline text-center"
          >
            مشاهده پروژه‌ها
          </Link>
          <Link
            to={user ? `${targetPath}/dashboard` : '/auth'}
            className="btn btn--secondary text-center"
          >
            ورود به داشبورد
          </Link>
        </div>

        {/* Note */}
        <p className="mt-8 text-center text-secondary-500 text-sm">
          این پروژه نمونه آزمایشگاهی است و برای محیط تولید طراحی نشده است.
        </p>
      </div>
    </div>
  );
}

export default Home;
