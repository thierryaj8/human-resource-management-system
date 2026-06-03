import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <h1 className="text-4xl font-bold text-black">HRMS</h1>
      <p className="mt-3 text-lg text-gray-700">Human Resource Management System</p>
      <p className="mt-2 text-sm text-gray-500">Manage employees, departments, positions, and more.</p>
      <Link
        to="/login"
        className="mt-8 rounded-lg bg-black px-8 py-3 text-sm font-medium text-white hover:bg-gray-800"
      >
        Login
      </Link>
    </div>
  );
}
