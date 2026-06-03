import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDepartments } from '../api/departments';
import { getEmployees } from '../api/employees';
import { getPositions } from '../api/positions';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/departments', label: 'Departments' },
  { to: '/positions', label: 'Positions' },
  { to: '/employees', label: 'Employees' },
  { to: '/reports', label: 'Leave Report' },
  { to: '/profile', label: 'Profile' }
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    Promise.all([getEmployees(), getDepartments(), getPositions()])
      .then(([emp, dep, pos]) => {
        const employees = emp.data;
        setStats({
          employees: employees.length,
          departments: dep.data.length,
          positions: pos.data.length,
          active: employees.filter((e) => e.EmpStatus === 'ACTIVE').length,
          onLeave: employees.filter((e) => e.EmpStatus === 'ON LEAVE').length
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black">Welcome, {user?.username}</h1>
        <p className="mt-1 text-gray-500">What would you like to do today?</p>
      </div>

      {/* Stat cards */}
      {stats && (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <StatCard icon="👥" label="Employees" value={stats.employees} />
          <StatCard icon="🏢" label="Departments" value={stats.departments} />
          <StatCard icon="💼" label="Positions" value={stats.positions} />
          <StatCard icon="✅" label="Active" value={stats.active} />
          <StatCard icon="🏖" label="On Leave" value={stats.onLeave} />
        </div>
      )}

      {/* Nav cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="rounded-xl border-2 border-transparent bg-white p-6 shadow-sm transition hover:border-black hover:shadow-md"
          >
            <span className="text-base font-semibold text-black">→ {link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-xl border bg-white p-4 text-center shadow-sm">
      <div className="text-2xl">{icon}</div>
      <div className="mt-1 text-xl font-bold text-black">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}
