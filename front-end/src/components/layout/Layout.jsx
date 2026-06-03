import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLogout = async () => { await logout(); navigate('/login'); };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Fixed desktop sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r bg-white md:block">
        <Sidebar user={user} onLogout={handleLogout} />
      </aside>

      {/* Mobile top bar */}
      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between border-b bg-white px-4 py-3 md:hidden">
        <button type="button" onClick={() => setMenuOpen((v) => !v)} className="rounded-lg border p-2 text-gray-600">
          {menuOpen ? '✕' : '☰'}
        </button>
        <span className="font-bold text-black">HRMS</span>
        <button type="button" onClick={handleLogout} className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600">
          Logout
        </button>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl">
            <Sidebar user={user} onLogout={handleLogout} />
          </aside>
        </div>
      )}

      {/* Main content — offset for fixed sidebar on desktop, offset for fixed header on mobile */}
      <main className="min-w-0 px-4 py-6 pt-20 sm:px-6 md:ml-64 md:pt-6">
        <Outlet />
      </main>
    </div>
  );
}
