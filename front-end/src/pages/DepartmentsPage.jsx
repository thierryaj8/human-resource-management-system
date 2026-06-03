import { useEffect, useMemo, useState } from 'react';
import * as departmentApi from '../api/departments';
import DepartmentForm from '../components/departments/DepartmentForm';
import DepartmentTable from '../components/departments/DepartmentTable';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import SearchInput from '../components/ui/SearchInput';
import { getErrorMessage } from '../utils/helpers';
import { filterDepartments } from '../utils/search';

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');

  const filteredDepartments = useMemo(
    () => filterDepartments(departments, search),
    [departments, search]
  );

  const loadDepartments = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await departmentApi.getDepartments();
      setDepartments(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load departments.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (department) => {
    setEditing(department);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      if (editing) {
        await departmentApi.updateDepartment(editing._id, form);
        setSuccess('Department updated successfully.');
      } else {
        await departmentApi.createDepartment(form);
        setSuccess('Department created successfully.');
      }
      closeModal();
      await loadDepartments();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to save department.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return;

    try {
      await departmentApi.deleteDepartment(id);
      setSuccess('Department deleted successfully.');
      await loadDepartments();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete department.'));
    }
  };

  return (
    <div>
      <PageHeader
        title="Departments"
        description="Manage organizational departments."
        action={<Button onClick={openCreate} className="w-full sm:w-auto">+ Add Department</Button>}
      />
      {error && <div className="mb-4"><Alert message={error} /></div>}
      {success && <div className="mb-4"><Alert type="success" message={success} /></div>}
      {!loading && (
        <div className="mb-4">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search departments..."
          />
        </div>
      )}
      {loading ? (
        <LoadingSpinner />
      ) : search && filteredDepartments.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          No departments match your search.
        </p>
      ) : (
        <DepartmentTable
          departments={filteredDepartments}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      <Modal open={modalOpen} title={editing ? 'Edit Department' : 'Add Department'} onClose={closeModal}>
        <DepartmentForm
          initialData={editing || { DepartName: '' }}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          submitting={submitting}
        />
      </Modal>
    </div>
  );
}
