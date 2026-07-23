import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';

function Sidebar({ activeMenu, setActiveMenu, sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setSidebarOpen(false);

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    navigate('/login');
  };
  const handleMenuClick = (menu) => {
    setActiveMenu(menu);

    // Tutup sidebar ketika di mobile
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Overlay Mobile */}
      {sidebarOpen && (
        <div
          className='fixed inset-0 bg-black/40 z-40 lg:hidden'
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:sticky
        top-0
        left-0

        h-screen
        lg:h-screen

        w-64

        bg-[#0F4C75]
        text-white

        p-6

        flex
        flex-col

        z-50

        transition-transform
        duration-300

        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}

        lg:translate-x-0
      `}
      >
        {/* Header */}
        <div className='flex justify-between items-center mb-10'>
          <h1 className='text-2xl font-bold'>Smart To-Do List</h1>

          {/* Tombol Close hanya muncul di mobile */}
          <button
            className='lg:hidden p-2 rounded-lg hover:bg-white/10 transition'
            onClick={() => setSidebarOpen(false)}
          >
            <X size={28} />
          </button>
        </div>

        {/* Menu */}

        <button
          onClick={() => handleMenuClick('dashboard')}
          className={`w-full text-left px-4 py-3 rounded-lg mb-3 transition ${
            activeMenu === 'dashboard'
              ? 'bg-white text-[#0F4C75]'
              : 'hover:bg-[#155d8b]'
          }`}
        >
          Beranda
        </button>

        <button
          onClick={() => handleMenuClick('tasks')}
          className={`w-full text-left px-4 py-3 rounded-lg mb-3 transition ${
            activeMenu === 'tasks'
              ? 'bg-white text-[#0F4C75]'
              : 'hover:bg-[#155d8b]'
          }`}
        >
          Tugas
        </button>

        <button
          onClick={() => handleMenuClick('history')}
          className={`w-full text-left px-4 py-3 rounded-lg transition ${
            activeMenu === 'history'
              ? 'bg-white text-[#0F4C75]'
              : 'hover:bg-[#155d8b]'
          }`}
        >
          Riwayat
        </button>

        {/* Logout */}

        <button
          onClick={handleLogout}
          className='w-full mt-auto bg-red-800 hover:bg-red-700 py-3 rounded-lg transition'
        >
          Keluar
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
