import { useEffect, useMemo, useState } from 'react';
import * as positionApi from '../api/positions';
import PositionForm from '../components/positions/PositionForm';
import PositionTable from '../components/positions/PositionTable';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import SearchInput from '../components/ui/SearchInput';
import { getErrorMessage } from '../utils/helpers';
import { filterPositions } from '../utils/search';

export default function PositionsPage() {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');

  const filteredPositions = useMemo(
    () => filterPositions(positions, search),
    [positions, search]
  );

  const loadPositions = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await positionApi.getPositions();
      setPositions(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load positions.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPositions();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (position) => {
    setEditing(position);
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
        await positionApi.updatePosition(editing._id, form);
        setSuccess('Position updated successfully.');
      } else {
        await positionApi.createPosition(form);
        setSuccess('Position created successfully.');
      }
      closeModal();
      await loadPositions();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to save position.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this position?')) return;

    try {
      await positionApi.deletePosition(id);
      setSuccess('Position deleted successfully.');
      await loadPositions();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete position.'));
    }
  };

  return (
    <div>
      <PageHeader
        title="Positions"
        description="Manage job positions and required qualifications."
        action={<Button onClick={openCreate} className="w-full sm:w-auto">+ Add Position</Button>}
      />
      {error && <div className="mb-4"><Alert message={error} /></div>}
      {success && <div className="mb-4"><Alert type="success" message={success} /></div>}
      {!loading && (
        <div className="mb-4">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search positions or qualifications..."
          />
        </div>
      )}
      {loading ? (
        <LoadingSpinner />
      ) : search && filteredPositions.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          No positions match your search.
        </p>
      ) : (
        <PositionTable
          positions={filteredPositions}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      <Modal open={modalOpen} title={editing ? 'Edit Position' : 'Add Position'} onClose={closeModal}>
        <PositionForm
          initialData={editing || { posName: '', requiredQualification: '' }}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          submitting={submitting}
        />
      </Modal>
    </div>
  );
}
