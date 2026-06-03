import { NavLink } from 'react-router-dom';
import { navGroups } from './navConfig';

export default function Sidebar({ user, onLogout }) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b px-5 py-4">
        <p className="text-xl font-bold text-black">HRMS</p>
        <p className="mt-0.5 text-sm text-gray-500">Hi, {user?.username}</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navGroups.map((group) =>
          group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-black text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))
        )}
      </nav>

      <div className="border-t p-3">
        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-lg border border-gray-300 py-2.5 text-sm font-medium text-black hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
