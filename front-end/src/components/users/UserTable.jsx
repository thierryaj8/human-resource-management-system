import Button from '../ui/Button';
import MobileCard from '../ui/MobileCard';

export default function UserTable({ users, onView }) {
  if (!users.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600 sm:p-8">
        No users found.
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-600 sm:px-6">Username</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-600 sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user._id}>
                <td className="px-4 py-4 font-medium sm:px-6">{user.username}</td>
                <td className="px-4 py-4 text-right sm:px-6">
                  <Button size="sm" variant="secondary" onClick={() => onView(user._id)}>👁 View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {users.map((user) => (
          <MobileCard
            key={user._id}
            title={user.username}
            actions={<Button variant="secondary" onClick={() => onView(user._id)}>👁 View</Button>}
          />
        ))}
      </div>
    </>
  );
}
