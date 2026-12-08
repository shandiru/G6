// Admin inbox tab to review and delete customer fitting enquiries.
import { Trash2 } from 'lucide-react';
import { api } from '../api/client';

export default function AdminEnquiriesTab({ enquiries, onRefresh }) {
  async function markReviewed(id, nextStatus) {
    await api.patch(`/admin/enquiries/${id}`, { status: nextStatus });
    await onRefresh();
  }

  async function removeEnquiry(id) {
    await api.delete(`/admin/enquiries/${id}`);
    await onRefresh();
  }

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl text-[#5C1A3D]">Fitting Enquiries ({enquiries.length})</h2>
      {enquiries.length === 0 ? (
        <p className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-6 text-sm text-[#2E1622]/75">
          No enquiries received yet.
        </p>
      ) : (
        enquiries.map((item) => (
          <div
            key={item._id}
            className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs text-[#2E1622]/70 uppercase tracking-wider">
                {item.status} · {item.serviceInterest}
                {item.preferredDate ? ` · ${item.preferredDate}` : ''}
              </p>
              <p className="text-base font-medium text-[#5C1A3D]">
                {item.name} <span className="text-sm font-normal text-[#2E1622]">({item.contact})</span>
              </p>
              <p className="text-sm text-[#2E1622]/85 whitespace-pre-line">{item.message}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  markReviewed(item._id, item.status === 'new' ? 'reviewed' : 'new')
                }
                className="px-3 py-1.5 text-xs border border-[#5C1A3D]/25 text-[#5C1A3D]"
              >
                {item.status === 'new' ? 'Mark Reviewed' : 'Reopen'}
              </button>
              <button
                type="button"
                onClick={() => removeEnquiry(item._id)}
                aria-label="Delete enquiry"
                className="p-2 text-[#8B1E3F] border border-[#8B1E3F]/25"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
