// Admin panel tab for creating, editing, and deleting lookbook projects with gallery uploads.
import { Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { api, getErrorMessage, resolveImageUrl } from '../api/client';

const EMPTY_FORM = {
  title: '',
  service: '',
  fabric: '',
  occasion: '',
  stitchingNotes: '',
  displayOrder: 0,
  isFeatured: true,
};

export default function AdminProjectsTab({ projects, services, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [keepImages, setKeepImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  function startEdit(proj) {
    setEditingId(proj._id);
    setForm({
      title: proj.title || '',
      service: proj.service?._id || proj.service || '',
      fabric: proj.fabric || '',
      occasion: proj.occasion || '',
      stitchingNotes: proj.stitchingNotes || '',
      displayOrder: proj.displayOrder || 0,
      isFeatured: Boolean(proj.isFeatured),
    });
    setKeepImages(proj.images || []);
    setNewFiles([]);
    setStatusMsg({ type: '', text: '' });
  }

  function resetForm() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, service: services[0]?._id || '' });
    setKeepImages([]);
    setNewFiles([]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const selectedService = form.service || services[0]?._id;
      if (!selectedService) {
        setStatusMsg({ type: 'error', text: 'Create at least one service first.' });
        setSaving(false);
        return;
      }

      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('service', selectedService);
      fd.append('fabric', form.fabric);
      fd.append('occasion', form.occasion);
      fd.append('stitchingNotes', form.stitchingNotes);
      fd.append('displayOrder', String(form.displayOrder));
      fd.append('isFeatured', String(form.isFeatured));
      if (editingId) {
        fd.append('keepImages', JSON.stringify(keepImages));
      }
      for (const file of newFiles) {
        fd.append('images', file);
      }

      if (editingId) {
        await api.put(`/admin/projects/${editingId}`, fd);
        setStatusMsg({ type: 'success', text: 'Lookbook project updated.' });
      } else {
        await api.post('/admin/projects', fd);
        setStatusMsg({ type: 'success', text: 'Lookbook project created.' });
      }

      resetForm();
      await onRefresh();
    } catch (err) {
      setStatusMsg({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/admin/projects/${id}`);
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      setStatusMsg({ type: 'error', text: getErrorMessage(err) });
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-5 bg-[#FFFDF9] border border-[#5C1A3D]/15 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#5C1A3D]">
            {editingId ? 'Edit Lookbook Piece' : 'Add Lookbook Piece'}
          </h2>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-[#5C1A3D] underline">
              Cancel edit
            </button>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1">Project Title</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1">Linked Service</label>
          <select
            required
            value={form.service || services[0]?._id || ''}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
          >
            {services.map((svc) => (
              <option key={svc._id} value={svc._id}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs uppercase tracking-wider mb-1">Fabric</label>
            <input
              type="text"
              value={form.fabric}
              onChange={(e) => setForm({ ...form, fabric: e.target.value })}
              className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider mb-1">Occasion</label>
            <input
              type="text"
              value={form.occasion}
              onChange={(e) => setForm({ ...form, occasion: e.target.value })}
              className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1">Stitching Notes</label>
          <textarea
            rows={4}
            required
            value={form.stitchingNotes}
            onChange={(e) => setForm({ ...form, stitchingNotes: e.target.value })}
            className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-xs uppercase tracking-wider mb-1">Order</label>
            <input
              type="number"
              min={0}
              value={form.displayOrder}
              onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-[#5C1A3D]/20 bg-[#F9F0E0]/40 text-sm tabular-nums"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm pt-5">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
            />
            <span>Feature on Home</span>
          </label>
        </div>

        {editingId && keepImages.length > 0 && (
          <div>
            <p className="text-xs uppercase tracking-wider mb-2">Current Gallery</p>
            <div className="flex flex-wrap gap-2">
              {keepImages.map((img) => (
                <div key={img} className="relative w-16 h-16 border border-[#5C1A3D]/20">
                  <img src={resolveImageUrl(img)} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    aria-label="Remove existing image"
                    onClick={() => setKeepImages((prev) => prev.filter((item) => item !== img))}
                    className="absolute -top-2 -right-2 w-5 h-5 bg-[#5C1A3D] text-[#F9F0E0] flex items-center justify-center"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1">
            Upload Gallery Photos (JPG, PNG, WEBP · max 5MB)
          </label>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setNewFiles(Array.from(e.target.files || []).slice(0, 10))}
            className="w-full text-xs"
          />
        </div>

        {statusMsg.text && (
          <p className={`text-sm ${statusMsg.type === 'error' ? 'text-[#8B1E3F]' : 'text-[#5C1A3D]'}`}>
            {statusMsg.text}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-2.5 bg-[#5C1A3D] text-[#F9F0E0] text-xs uppercase tracking-widest disabled:opacity-60"
        >
          {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add to Lookbook'}
        </button>
      </form>

      <div className="lg:col-span-7 space-y-4">
        <h2 className="font-display text-2xl text-[#5C1A3D]">Lookbook Pieces ({projects.length})</h2>
        {projects.length === 0 ? (
          <p className="text-sm text-[#2E1622]/70 bg-[#FFFDF9] border border-[#5C1A3D]/15 p-6">
            No lookbook pieces yet.
          </p>
        ) : (
          projects.map((proj) => (
            <div
              key={proj._id}
              className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-5 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                {proj.images?.[0] && (
                  <img
                    src={resolveImageUrl(proj.images[0])}
                    alt={proj.title}
                    className="w-20 h-16 object-cover border border-[#5C1A3D]/15 shrink-0"
                  />
                )}
                <div>
                  <h3 className="font-display text-xl text-[#5C1A3D]">{proj.title}</h3>
                  <p className="text-xs text-[#2E1622]/70 mt-0.5">
                    {proj.service?.title || 'Unassigned'} · {proj.fabric || 'Custom fabric'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(proj)}
                  className="px-3 py-1.5 text-xs border border-[#5C1A3D]/25 text-[#5C1A3D] hover:bg-[#5C1A3D]/5"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(proj._id)}
                  aria-label={`Delete ${proj.title}`}
                  className="p-2 text-[#8B1E3F] border border-[#8B1E3F]/25 hover:bg-[#8B1E3F]/5"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
