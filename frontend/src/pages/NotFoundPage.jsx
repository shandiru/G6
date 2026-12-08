// 404 page styled in Royal Purple, Soft Gold, and Lavender Mist directing visitors back to the boutique showcase.
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';

export default function NotFoundPage() {
  return (
    <main className="w-full pt-44 pb-28 px-5 sm:px-8 text-center space-y-6 bg-[#FBF3E8] text-[#3F1D38]">
      <div className="max-w-4xl mx-auto space-y-6">
        <PageTitle title="Page Not Found" />
        <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest">
          ERROR // PATTERN MISSING
        </p>
        <h1 className="font-display text-[22vw] sm:text-[13vw] uppercase text-[#3F1D38] leading-[0.82] tracking-tighter">
          404
        </h1>
        <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#F0A87A] leading-[0.88] tracking-tighter">
          THIS PATTERN PAGE COULD NOT BE FOUND
        </h2>
        <p className="text-xs uppercase tracking-widest text-[#3F1D38]/70 max-w-md mx-auto leading-relaxed">
          The link may have moved or been retired from the studio archive.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>RETURN HOME</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
