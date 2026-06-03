import { useState } from 'react';

export default function PositionForm({ initialData, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(initialData);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-700">Position Name</span>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
          value={form.posName}
          onChange={(e) => setForm({ ...form, posName: e.target.value })}
          required
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-700">Required Qualification</span>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
          value={form.requiredQualification}
          onChange={(e) => setForm({ ...form, requiredQualification: e.target.value })}
          required
        />
      </label>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="w-full rounded-lg border px-4 py-2.5 text-sm sm:w-auto">
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white sm:w-auto"
        >
          {submitting ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
