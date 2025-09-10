/* eslint-disable no-unused-vars */
import UserAvatar from '../features/authentication/UserAvatar';
import useUser from '../features/authentication/useUser';
import HeaderMenu from './HeaderMenu';
import { HiOutlineMenu } from 'react-icons/hi';
import { useMobileSidebar } from '../context/MobileSidebarContext';

function Header() {
  const { isLoading, user } = useUser();
  const { toggleMobileSidebar } = useMobileSidebar();

  return (
    <div className='bg-secondary-0 py-4 px-4 sm:px-8 border-b border-secondary-200 '>
      <div
        className={`container xl:max-w-screen-lg w-full flex items-center justify-between md:justify-end gap-x-4
        ${isLoading ? 'blur-sm opacity-50' : ''}`}
      >
        {/* Mobile hamburger (RTL: placed at far right visually) */}
        <button
          type='button'
          className='md:hidden p-2 rounded-lg border border-secondary-200 text-secondary-700 hover:bg-secondary-100'
          onClick={toggleMobileSidebar}
          aria-label='باز کردن منوی ناوبری'
        >
          <HiOutlineMenu className='w-6 h-6' />
        </button>

        <div className='flex items-center gap-x-8'>
          <UserAvatar />
          <HeaderMenu />
        </div>
      </div>
    </div>
  );
}

export default Header;
