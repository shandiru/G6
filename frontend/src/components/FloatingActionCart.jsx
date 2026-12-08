// Isolated fixed top-right Floating Action Fitting Bag button in Royal Purple, Soft Gold, and Lavender Mist.
import { ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFittingBag } from '../context/FittingBagContext';

export default function FloatingActionCart() {
  const { items, drawerOpen, setDrawerOpen, removeItem, clearBag } = useFittingBag();

  return (
    <>
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label={`Open fitting bag (${items.length} selected)`}
        className="fixed top-5 right-5 sm:top-6 sm:right-6 z-50 w-16 h-16 rounded-full bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] shadow-[0_12px_30px_rgba(22,30,38,0.28)] inline-flex items-center justify-center hover:bg-[#3F1D38] hover:scale-110 transition-all duration-200 cursor-pointer"
      >
        <ShoppingBag className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
        <span className="absolute -top-0.5 -right-0.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#3F1D38] text-[#FBF3E8] border border-[#FBF3E8] text-[10px] font-bold inline-flex items-center justify-center tabular-nums">
          {items.length}
        </span>
      </button>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3F1D38]/70 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Fitting selection bag"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-full max-w-md bg-[#FBF3E8] text-[#3F1D38] h-full border-l-2 border-[#3F1D38] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between border-b-2 border-[#3F1D38] pb-4">
                <div>
                  <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                    STUDIO SHORTLIST
                  </span>
                  <h2 className="font-display text-4xl uppercase tracking-tighter leading-[0.85] text-[#3F1D38] mt-2">
                    FITTING BAG
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close fitting bag"
                  className="w-10 h-10 border-2 border-[#3F1D38] bg-[#FBF3E8] text-[#3F1D38] inline-flex items-center justify-center hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="py-12 space-y-3 border-b border-[#3F1D38]/20">
                  <p className="text-xs uppercase tracking-widest font-bold text-[#3F1D38]">
                    NO GARMENTS SHORTLISTED YET
                  </p>
                  <p className="text-sm text-[#3F1D38]/75 leading-relaxed">
                    Add tailoring disciplines or lookbook pieces as you browse to reference them
                    when requesting your studio appointment.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#3F1D38]/15 border-b-2 border-[#3F1D38]">
                  {items.map((item) => (
                    <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                          {item.category}
                        </span>
                        <Link
                          to={item.type === 'service' ? `/services/${item.slug}` : `/projects/${item.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="block font-display text-2xl uppercase text-[#3F1D38] tracking-tighter leading-[0.9] hover:line-through decoration-[#F0A87A] decoration-2 pt-1"
                        >
                          {item.title}
                        </Link>
                        {item.meta && (
                          <p className="text-xs text-[#3F1D38]/70 tracking-wide">{item.meta}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="p-2 text-[#3F1D38]/70 hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-6 space-y-3">
              <a
                href="/#contact"
                onClick={() => setDrawerOpen(false)}
                className="w-full inline-flex items-center justify-center px-6 py-4 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors"
              >
                BOOK FITTING WITH SELECTION
              </a>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clearBag}
                  className="w-full py-2 text-[11px] font-bold uppercase tracking-widest text-[#3F1D38]/70 hover:text-[#3F1D38] hover:line-through decoration-2 cursor-pointer"
                >
                  CLEAR SHORTLIST
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
