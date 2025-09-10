import { HiArrowRight } from 'react-icons/hi';
import useMoveBack from '../hooks/useMoveBack';

function NotFound() {
  const moveBack = useMoveBack();
  return (
    <div className="h-screen bg-secondary-0">
      <div className="relative min-h-screen overflow-hidden w-full ">
        <img
          src="https://www.zh1.ir/wp-content/uploads/What-is-404-error-01.jpg"
          alt="پس‌زمینه"
          className="hidden xl:block absolute w-full h-full object-cover object-left"
        />

        <div className="relative z-10 flex flex-col items-center justify-center xl:items-start xl:justify-end min-h-screen text-center p-4 text-black xl:pb-10">
          <h1 className="lg:text-2xl text-xl font-bold mb-6">
            صفحه ای که دنبالش بودید، پیدا نشد
          </h1>

          <button
            onClick={moveBack}
            className="flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-black rounded-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300"
          >
            <HiArrowRight className="w-5 h-5" />
            <span>برگشت</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
