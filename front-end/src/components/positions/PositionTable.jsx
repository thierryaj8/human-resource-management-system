import Button from '../ui/Button';
import MobileCard from '../ui/MobileCard';

export default function PositionTable({ positions, onEdit, onDelete }) {
  if (!positions.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600 sm:p-8">
        No positions found.
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-600 sm:px-6">Position</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600 sm:px-6">Qualification</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-600 sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {positions.map((position) => (
              <tr key={position._id}>
                <td className="px-4 py-4 font-medium sm:px-6">{position.posName}</td>
                <td className="px-4 py-4 sm:px-6">{position.requiredQualification}</td>
                <td className="px-4 py-4 text-right sm:px-6">
                  <div className="flex flex-nowrap justify-end gap-1">
                    <Button size="sm" variant="edit" onClick={() => onEdit(position)}>✎ Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => onDelete(position._id)}>✕ Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {positions.map((position) => (
          <MobileCard
            key={position._id}
            title={position.posName}
            fields={[{ label: 'Qualification', value: position.requiredQualification }]}
            actions={
              <>
                <Button size="sm" variant="edit" onClick={() => onEdit(position)}>✎ Edit</Button>
                <Button size="sm" variant="danger" onClick={() => onDelete(position._id)}>✕ Delete</Button>
              </>
            }
          />
        ))}
      </div>
    </>
  );
}
