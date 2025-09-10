import { Outlet } from 'react-router-dom';
import Header from './Header';
import { MobileSidebarProvider } from '../context/MobileSidebarContext';

function AppLayout({ children }) {
  return (
    <MobileSidebarProvider>
      <div className='grid h-screen grid-rows-[auto_1fr] grid-cols-[15rem_1fr]'>
        <Header />
        {/* <Sidebar /> */}

        {children}
        <div className='bg-secondary-100 p-8 overflow-y-auto'>
          <div className='mx-auto max-w-screen-lg flex flex-col gap-y-12'>
            <Outlet />
          </div>
        </div>
      </div>
    </MobileSidebarProvider>
  );
}

export default AppLayout;
