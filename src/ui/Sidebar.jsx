import { useMobileSidebar } from '../context/MobileSidebarContext';

function Sidebar({ children }) {
  const { isMobileSidebarOpen, closeMobileSidebar } = useMobileSidebar();

  function handleAsideClick(e) {
    const anchor = e.target.closest('a');
    if (anchor) closeMobileSidebar();
  }

  return (
    <>
      {/* Overlay for mobile (render only when open to avoid constant backdrop blur) */}
      {isMobileSidebarOpen && (
        <div
          className='fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden transition-opacity duration-200'
          onClick={closeMobileSidebar}
        />
      )}

      {/* Drawer */}
      <aside
        onClick={handleAsideClick}
        className={`mobile-drawer fixed top-0 right-0 h-full w-64 z-50 md:static md:h-auto md:w-auto bg-secondary-0 border-l border-secondary-200 p-4 transform transition-transform duration-300 ease-out
        ${isMobileSidebarOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0`}
      >
        <ul className='flex flex-col gap-y-4'>{children}</ul>
      </aside>
    </>
  );
}

export default Sidebar;
