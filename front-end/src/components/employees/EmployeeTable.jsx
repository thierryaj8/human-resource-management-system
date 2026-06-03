import Button from '../ui/Button';
import MobileCard from '../ui/MobileCard';
import { formatDate } from '../../utils/helpers';

export default function EmployeeTable({ employees, onEdit, onDelete, onView }) {
  if (!employees.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600 sm:p-8">
        No employees found.
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white lg:block">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">Name</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">Department</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">Position</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">Status</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">Hire Date</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((employee) => (
              <tr key={employee._id}>
                <td className="px-4 py-3 font-medium">
                  {employee.EmpFirstName} {employee.EmpLatName}
                </td>
                <td className="px-4 py-3">{employee.DepartName?.DepartName || '—'}</td>
                <td className="px-4 py-3">{employee.posName?.posName || '—'}</td>
                <td className="px-4 py-3">{employee.EmpStatus}</td>
                <td className="px-4 py-3">{formatDate(employee.EmpHireDate)}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-nowrap justify-end gap-1">
                    <Button size="sm" variant="secondary" onClick={() => onView(employee)}>👁 View</Button>
                    <Button size="sm" variant="edit" onClick={() => onEdit(employee)}>✎ Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => onDelete(employee._id)}>✕ Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 lg:hidden">
        {employees.map((employee) => (
          <MobileCard
            key={employee._id}
            title={`${employee.EmpFirstName} ${employee.EmpLatName}`}
            subtitle={employee.EmpStatus}
            fields={[
              { label: 'Department', value: employee.DepartName?.DepartName },
              { label: 'Position', value: employee.posName?.posName },
              { label: 'Hire Date', value: formatDate(employee.EmpHireDate) },
              { label: 'Email', value: employee.EmpEmail }
            ]}
            actions={
              <>
                <Button size="sm" variant="secondary" onClick={() => onView(employee)}>👁 View</Button>
                <Button size="sm" variant="edit" onClick={() => onEdit(employee)}>✎ Edit</Button>
                <Button size="sm" variant="danger" onClick={() => onDelete(employee._id)}>✕ Delete</Button>
              </>
            }
          />
        ))}
      </div>
    </>
  );
}
