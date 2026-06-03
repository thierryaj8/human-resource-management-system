import MobileCard from '../ui/MobileCard';
import { formatDate } from '../../utils/helpers';

export default function EmployeeReportView({ report }) {
  if (!report) return null;

  return (
    <>
      <div className="mb-6 flex gap-4">
        <StatCard icon="🏖" label="On Leave" value={report.totalOnLeave} />
        <StatCard icon="🏢" label="Departments" value={report.totalDepartments} />
      </div>

      {report.departments.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
          No employees are currently on leave.
        </div>
      ) : (
        report.departments.map((group) => (
          <section
            key={group.department._id || group.department.DepartName}
            className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white"
          >
            <div className="border-b border-gray-100 bg-gray-50 px-4 py-3 sm:px-6">
              <h2 className="font-semibold text-black">🏢 {group.department.DepartName}</h2>
              <p className="text-sm text-gray-500">{group.count} employee(s) on leave</p>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    {['Name', 'Position', 'Email', 'Phone', 'Hire Date'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left font-semibold text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {group.employees.map((e) => (
                    <tr key={e._id} className="border-b border-gray-50 last:border-0">
                      <td className="px-4 py-3 font-medium">{e.EmpFirstName} {e.EmpLatName}</td>
                      <td className="px-4 py-3 text-gray-600">{e.posName?.posName || '—'}</td>
                      <td className="px-4 py-3 text-gray-600">{e.EmpEmail}</td>
                      <td className="px-4 py-3 text-gray-600">{e.EmpTelephone}</td>
                      <td className="px-4 py-3 text-gray-600">{formatDate(e.EmpHireDate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 p-4 md:hidden">
              {group.employees.map((e) => (
                <MobileCard
                  key={e._id}
                  title={`${e.EmpFirstName} ${e.EmpLatName}`}
                  subtitle={e.posName?.posName}
                  fields={[
                    { label: 'Email', value: e.EmpEmail },
                    { label: 'Phone', value: e.EmpTelephone },
                    { label: 'Hire Date', value: formatDate(e.EmpHireDate) }
                  ]}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-4 shadow-sm">
      <div className="text-2xl">{icon}</div>
      <div className="mt-1 text-2xl font-bold text-black">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}
