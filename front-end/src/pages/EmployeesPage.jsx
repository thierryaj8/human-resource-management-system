import { useEffect, useMemo, useState } from 'react';
import * as departmentApi from '../api/departments';
import * as employeeApi from '../api/employees';
import * as positionApi from '../api/positions';
import EmployeeForm from '../components/employees/EmployeeForm';
import EmployeeTable from '../components/employees/EmployeeTable';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import SearchInput from '../components/ui/SearchInput';
import { EMPTY_EMPLOYEE } from '../constants/employee';
import { formatDate, getErrorMessage } from '../utils/helpers';
import { filterEmployees } from '../utils/search';

function toFormData(employee) {
  return {
    EmpFirstName: employee.EmpFirstName,
    EmpLatName: employee.EmpLatName,
    EmpGender: employee.EmpGender,
    EmpDateOfBirth: employee.EmpDateOfBirth?.slice(0, 10) || '',
    EmpEmail: employee.EmpEmail,
    EmpTelephone: employee.EmpTelephone,
    EmpAddress: employee.EmpAddress,
    EmpHireDate: employee.EmpHireDate?.slice(0, 10) || '',
    EmpStatus: employee.EmpStatus,
    DepartName: employee.DepartName?._id || employee.DepartName || '',
    posName: employee.posName?._id || employee.posName || ''
  };
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const filteredEmployees = useMemo(
    () => filterEmployees(employees, search),
    [employees, search]
  );

  const canAddEmployee = departments.length > 0 && positions.length > 0;

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [employeesRes, departmentsRes, positionsRes] = await Promise.all([
        employeeApi.getEmployees(),
        departmentApi.getDepartments(),
        positionApi.getPositions()
      ]);
      setEmployees(employeesRes.data);
      setDepartments(departmentsRes.data);
      setPositions(positionsRes.data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load employees.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    if (!canAddEmployee) {
      setError('Add at least one department and one position before creating employees.');
      return;
    }
    setEditing(null);
    setFormModalOpen(true);
  };

  const openEdit = (employee) => {
    setEditing(employee);
    setFormModalOpen(true);
  };

  const openView = (employee) => {
    setViewing(employee);
    setViewModalOpen(true);
  };

  const closeFormModal = () => {
    setFormModalOpen(false);
    setEditing(null);
  };

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      if (editing) {
        await employeeApi.updateEmployee(editing._id, form);
        setSuccess('Employee updated successfully.');
      } else {
        await employeeApi.createEmployee(form);
        setSuccess('Employee created successfully.');
      }
      closeFormModal();
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to save employee.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;

    try {
      setError('');
      await employeeApi.deleteEmployee(id);
      setSuccess('Employee deleted successfully.');
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete employee.'));
    }
  };

  return (
    <div>
      <PageHeader
        title="Employees"
        description="Create, view, update, and delete employee records."
        action={
          <Button
            onClick={openCreate}
            className="w-full sm:w-auto"
            disabled={!loading && !canAddEmployee}
          >
            + Add Employee
          </Button>
        }
      />

      {!loading && !canAddEmployee && (
        <div className="mb-4">
          <Alert
            type="info"
            message="Create at least one department and one position before adding employees."
          />
        </div>
      )}

      {error && <div className="mb-4"><Alert message={error} /></div>}
      {success && <div className="mb-4"><Alert type="success" message={success} /></div>}

      {!loading && employees.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1 sm:max-w-md">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search by name, email, department, position, status..."
            />
          </div>
          <p className="text-sm text-slate-500">
            {filteredEmployees.length} of {employees.length} employee(s)
          </p>
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : employees.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-slate-600">No employees yet.</p>
          {canAddEmployee && (
            <Button onClick={openCreate} className="mt-4">+ Add your first employee</Button>
          )}
        </div>
      ) : search && filteredEmployees.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          No employees match your search.
        </p>
      ) : (
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={openEdit}
          onDelete={handleDelete}
          onView={openView}
        />
      )}

      <Modal
        open={formModalOpen}
        title={editing ? 'Edit Employee' : 'Add Employee'}
        onClose={closeFormModal}
        wide
      >
        <EmployeeForm
          key={editing?._id || 'new'}
          initialData={editing ? toFormData(editing) : EMPTY_EMPLOYEE}
          departments={departments}
          positions={positions}
          onSubmit={handleSubmit}
          onCancel={closeFormModal}
          submitting={submitting}
        />
      </Modal>

      <Modal open={viewModalOpen} title="Employee Details" onClose={() => setViewModalOpen(false)}>
        {viewing && (
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <Detail label="First Name" value={viewing.EmpFirstName} />
            <Detail label="Last Name" value={viewing.EmpLatName} />
            <Detail label="Gender" value={viewing.EmpGender} />
            <Detail label="Date of Birth" value={formatDate(viewing.EmpDateOfBirth)} />
            <Detail label="Email" value={viewing.EmpEmail} />
            <Detail label="Telephone" value={viewing.EmpTelephone} />
            <Detail label="Address" value={viewing.EmpAddress} className="sm:col-span-2" />
            <Detail label="Hire Date" value={formatDate(viewing.EmpHireDate)} />
            <Detail label="Status" value={viewing.EmpStatus} />
            <Detail label="Department" value={viewing.DepartName?.DepartName} />
            <Detail label="Position" value={viewing.posName?.posName} />
          </dl>
        )}
      </Modal>
    </div>
  );
}

function Detail({ label, value, className = '' }) {
  return (
    <div className={className}>
      <dt className="font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 text-slate-900">{value || '—'}</dd>
    </div>
  );
}
