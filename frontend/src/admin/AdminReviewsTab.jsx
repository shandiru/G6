// Admin moderation tab to approve, reject, or delete client reviews.
import { Trash2 } from 'lucide-react';
import { api } from '../api/client';

export default function AdminReviewsTab({ reviews, onRefresh }) {
  async function setStatus(id, status) {
    await api.patch(`/admin/reviews/${id}`, { status });
    await onRefresh();
  }

  async function removeReview(id) {
    await api.delete(`/admin/reviews/${id}`);
    await onRefresh();
  }

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl text-[#5C1A3D]">Client Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-6 text-sm text-[#2E1622]/75">
          No client reviews submitted yet.
        </p>
      ) : (
        reviews.map((rev) => (
          <div
            key={rev._id}
            className="bg-[#FFFDF9] border border-[#5C1A3D]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs text-[#2E1622]/70 uppercase tracking-wider">
                {rev.status} · {rev.rating}/5 · {rev.serviceName}
              </p>
              <p className="text-sm font-medium text-[#5C1A3D]">{rev.customerName}</p>
              <p className="text-sm text-[#2E1622]/85">&ldquo;{rev.comment}&rdquo;</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {rev.status !== 'approved' && (
                <button
                  type="button"
                  onClick={() => setStatus(rev._id, 'approved')}
                  className="px-3 py-1.5 text-xs bg-[#5C1A3D] text-[#F9F0E0]"
                >
                  Approve
                </button>
              )}
              {rev.status !== 'rejected' && (
                <button
                  type="button"
                  onClick={() => setStatus(rev._id, 'rejected')}
                  className="px-3 py-1.5 text-xs border border-[#5C1A3D]/25 text-[#5C1A3D]"
                >
                  Reject
                </button>
              )}
              <button
                type="button"
                onClick={() => removeReview(rev._id)}
                aria-label="Delete review"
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
