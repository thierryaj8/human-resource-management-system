import Button from '../ui/Button';
import MobileCard from '../ui/MobileCard';

export default function DepartmentTable({ departments, onEdit, onDelete }) {
  if (!departments.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600 sm:p-8">
        No departments found.
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-600 sm:px-6">Department Name</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-600 sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {departments.map((department) => (
              <tr key={department._id}>
                <td className="px-4 py-4 font-medium sm:px-6">{department.DepartName}</td>
                <td className="px-4 py-4 text-right sm:px-6">
                  <div className="flex flex-nowrap justify-end gap-1">
                    <Button size="sm" variant="edit" onClick={() => onEdit(department)}>✎ Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => onDelete(department._id)}>✕ Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {departments.map((department) => (
          <MobileCard
            key={department._id}
            title={department.DepartName}
            actions={
              <>
                <Button size="sm" variant="edit" onClick={() => onEdit(department)}>✎ Edit</Button>
                <Button size="sm" variant="danger" onClick={() => onDelete(department._id)}>✕ Delete</Button>
              </>
            }
          />
        ))}
      </div>
    </>
  );
}
