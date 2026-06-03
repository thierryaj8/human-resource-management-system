import { useEffect, useState } from 'react';
import * as userApi from '../api/users';
import UserTable from '../components/users/UserTable';
import Alert from '../components/ui/Alert';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import { getErrorMessage } from '../utils/helpers';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await userApi.getUsers();
      setUsers(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load users.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleView = async (id) => {
    try {
      const { data } = await userApi.getUserById(id);
      setSelectedUser(data.user);
      setModalOpen(true);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load user details.'));
    }
  };

  return (
    <div>
      <PageHeader title="Users" description="View all registered system users." />
      {error && <div className="mb-4"><Alert message={error} /></div>}
      {loading ? <LoadingSpinner /> : <UserTable users={users} onView={handleView} />}

      <Modal open={modalOpen} title="User Details" onClose={() => setModalOpen(false)}>
        {selectedUser && (
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-medium text-slate-500">Username</dt>
              <dd className="mt-1 text-lg font-semibold">{selectedUser.username}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">User ID</dt>
              <dd className="mt-1 font-mono text-slate-700">{selectedUser._id}</dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  );
}
