import { useRef, useState } from 'react';
import { updateAvatar } from '../api/auth';
import PageHeader from '../components/ui/PageHeader';
import { useAuth } from '../context/AuthContext';

function resizeImage(file, maxSize = 256) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = url;
  });
}

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef();

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSaving(true); setError('');
    try {
      const base64 = await resizeImage(file);
      await updateAvatar(base64);
      await refreshUser();
    } catch { setError('Failed to upload image.'); }
    finally { setSaving(false); e.target.value = ''; }
  };

  return (
    <div>
      <PageHeader title="👤 Profile" description="Your account information." />
      <div className="rounded-xl border border-gray-200 bg-white p-6">

        {/* Avatar */}
        <div className="mb-6 flex items-center gap-4">
          <div
            className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-gray-300 bg-gray-100 hover:border-black"
            onClick={() => inputRef.current.click()}
            title="Click to change photo"
          >
            {user?.avatar
              ? <img src={user.avatar} alt="avatar" className="h-full w-full object-cover" />
              : <span className="text-3xl text-gray-400">👤</span>
            }
          </div>
          <div>
            <button
              type="button"
              onClick={() => inputRef.current.click()}
              disabled={saving}
              className="rounded-lg border border-gray-400 px-3 py-1.5 text-xs font-medium hover:bg-gray-100 disabled:opacity-50"
            >
              {saving ? 'Uploading...' : '📷 Change Photo'}
            </button>
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
          </div>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </div>

        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-gray-500">Username</dt>
            <dd className="mt-0.5 text-base font-semibold">{user?.username}</dd>
          </div>
          <div>
            <dt className="text-gray-500">User ID</dt>
            <dd className="mt-0.5 font-mono text-gray-700">{user?._id}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
