import { useEffect, useRef, useState } from 'react';
import { HiOutlineX } from 'react-icons/hi';

function Modal({ open, children, onClose, title }) {
  const ref = useRef();
  const [visible, setVisible] = useState(false); // برای انیمیشن

  // انیمیشن ظاهر شدن
  useEffect(() => {
    if (open) {
      setTimeout(() => setVisible(true), 10); // اندکی تأخیر برای فعال‌سازی animation
    } else {
      setVisible(false);
    }
  }, [open]);

  // کلیک بیرون از مودال
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClick);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="backdrop-blur-sm fixed top-0 left-0 w-full h-screen bg-secondary-800 bg-opacity-30 z-50 flex items-center justify-center">
      <div
        ref={ref}
        className={`
          rounded-lg bg-secondary-0 p-4 shadow-lg transition-all duration-300 ease-out
          w-[calc(100vw-2rem)] md:max-w-xl max-h-[calc(100vh-2rem)] overflow-y-auto
          transform ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
        `}
      >
        <div className="flex items-center justify-between border-b border-b-secondary-300 pb-2 mb-6">
          <p className="text-secondary-700 font-bold text-base">{title}</p>
          <button onClick={onClose}>
            <HiOutlineX className="w-5 h-5 text-secondary-500" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
