// Admin password change tab that invalidates prior sessions upon update.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getErrorMessage } from '../api/client';

export default function AdminPasswordTab() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const { data } = await api.post('/auth/change-password', {
        currentPassword,
        newPassword,
      });
      setMessage({ type: 'success', text: data?.message || 'Password updated.' });
      setTimeout(() => navigate('/admin/login', { replace: true }), 1000);
    } catch (err) {
      setMessage({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md bg-[#FFFDF9] border border-[#5C1A3D]/15 p-6 space-y-4"
    >
      <h2 className="font-display text-2xl text-[#5C1A3D]">Change Admin Password</h2>
      <p className="text-xs text-[#2E1622]/75">
        Updating your password signs out all active sessions for security.
      </p>

      <div>
        <label className="block text-xs uppercase tracking-wider mb-1">Current Password</label>
        <input
          type="password"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider mb-1">
          New Password (min 10 characters)
        </label>
        <input
          type="password"
          required
          minLength={10}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider mb-1">Confirm New Password</label>
        <input
          type="password"
          required
          minLength={10}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
        />
      </div>

      {message.text && (
        <p className={`text-sm ${message.type === 'error' ? 'text-[#8B1E3F]' : 'text-[#5C1A3D]'}`}>
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="px-6 py-2.5 bg-[#5C1A3D] text-[#F9F0E0] text-xs uppercase tracking-widest disabled:opacity-60"
      >
        {saving ? 'Updating...' : 'Update Password'}
      </button>
    </form>
  );
}
