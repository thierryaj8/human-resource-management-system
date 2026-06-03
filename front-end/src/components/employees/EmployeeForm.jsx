import { useEffect, useState } from 'react';
import { GENDER_OPTIONS, STATUS_OPTIONS } from '../../constants/employee';

export default function EmployeeForm({
  initialData,
  departments,
  positions,
  onSubmit,
  onCancel,
  submitting
}) {
  const [form, setForm] = useState(initialData);

  useEffect(() => {
    setForm(initialData);
  }, [initialData]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field label="First Name" value={form.EmpFirstName} onChange={(v) => updateField('EmpFirstName', v)} />
      <Field label="Last Name" value={form.EmpLatName} onChange={(v) => updateField('EmpLatName', v)} />
      <SelectField
        label="Gender"
        value={form.EmpGender}
        onChange={(v) => updateField('EmpGender', v)}
        options={GENDER_OPTIONS}
      />
      <Field
        label="Date of Birth"
        type="date"
        value={form.EmpDateOfBirth}
        onChange={(v) => updateField('EmpDateOfBirth', v)}
      />
      <Field label="Email" type="email" value={form.EmpEmail} onChange={(v) => updateField('EmpEmail', v)} />
      <Field label="Telephone" value={form.EmpTelephone} onChange={(v) => updateField('EmpTelephone', v)} />
      <Field label="Address" className="sm:col-span-2" value={form.EmpAddress} onChange={(v) => updateField('EmpAddress', v)} />
      <Field label="Hire Date" type="date" value={form.EmpHireDate} onChange={(v) => updateField('EmpHireDate', v)} />
      <SelectField
        label="Status"
        value={form.EmpStatus}
        onChange={(v) => updateField('EmpStatus', v)}
        options={STATUS_OPTIONS}
      />
      <SelectField
        label="Department"
        value={form.DepartName}
        onChange={(v) => updateField('DepartName', v)}
        options={departments.map((d) => ({ value: d._id, label: d.DepartName }))}
        emptyMessage={departments.length === 0 ? 'No departments available' : undefined}
      />
      <SelectField
        label="Position"
        value={form.posName}
        onChange={(v) => updateField('posName', v)}
        options={positions.map((p) => ({ value: p._id, label: p.posName }))}
        emptyMessage={positions.length === 0 ? 'No positions available' : undefined}
      />
      <div className="flex flex-col-reverse gap-2 sm:col-span-2 sm:flex-row sm:justify-end">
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

function Field({ label, value, onChange, type = 'text', className = '' }) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1 block font-medium text-slate-700">{label}</span>
      <input
        type={type}
        className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options, emptyMessage }) {
  const normalized = options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option
  );
  const hasOptions = normalized.length > 0;

  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700">{label}</span>
      <select
        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 disabled:bg-slate-100"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={hasOptions}
        disabled={!hasOptions}
      >
        <option value="">{hasOptions ? 'Select...' : emptyMessage || 'No options'}</option>
        {normalized.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
