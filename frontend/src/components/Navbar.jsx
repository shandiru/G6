// Fixed asymmetrical header using Aubergine, Apricot, and Cream brand colors.
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import G6Logo from './G6Logo';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const linkClass = ({ isActive }) =>
    `text-[12px] uppercase tracking-widest transition-all decoration-2 hover:line-through whitespace-nowrap px-2 py-0.5 ${
      isActive ? 'bg-[#F0A87A] text-[#FBF3E8] font-bold' : 'font-medium text-[#3F1D38] hover:text-[#F0A87A]'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      <div className="w-full px-5 sm:px-8 pt-5 sm:pt-6 pb-3 flex items-start justify-between">
        <Link
          to="/"
          className="pointer-events-auto inline-flex items-center bg-[#FBF3E8]/95 backdrop-blur-sm p-1.5 border-2 border-[#3F1D38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0A87A]"
          aria-label="G6 Creations Home"
        >
          <G6Logo />
        </Link>

        <nav
          className="hidden md:flex flex-col items-end gap-1 mr-24 lg:mr-32 pointer-events-auto bg-[#FBF3E8]/95 backdrop-blur-sm px-3 py-2 border-2 border-[#3F1D38]"
          aria-label="Primary navigation"
        >
          <NavLink to="/" end className={linkClass}>
            HOME
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            SERVICES
          </NavLink>
          <NavLink to="/projects" className={linkClass}>
            LOOKBOOK
          </NavLink>
          <a
            href="/#reviews"
            className="text-[12px] font-medium text-[#3F1D38] uppercase tracking-widest decoration-2 hover:line-through hover:text-[#F0A87A] whitespace-nowrap px-2 py-0.5"
          >
            REVIEWS
          </a>
          <a
            href="/#contact"
            className="text-[12px] font-medium text-[#3F1D38] uppercase tracking-widest decoration-2 hover:line-through hover:text-[#F0A87A] whitespace-nowrap px-2 py-0.5"
          >
            BOOK FITTING
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden mr-20 mt-1 pointer-events-auto inline-flex items-center justify-center w-10 h-10 bg-[#3F1D38] text-[#FBF3E8] border-2 border-[#3F1D38]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden mx-5 mt-2 p-6 bg-[#3F1D38] text-[#FBF3E8] border-2 border-[#F0A87A] flex flex-col gap-3 pointer-events-auto"
          aria-label="Mobile navigation"
        >
          <Link to="/" className="text-xs uppercase tracking-widest py-1 px-2 hover:bg-[#F0A87A] hover:text-[#FBF3E8] decoration-2">
            HOME
          </Link>
          <Link
            to="/services"
            className="text-xs uppercase tracking-widest py-1 px-2 hover:bg-[#F0A87A] hover:text-[#FBF3E8] decoration-2"
          >
            SERVICES
          </Link>
          <Link
            to="/projects"
            className="text-xs uppercase tracking-widest py-1 px-2 hover:bg-[#F0A87A] hover:text-[#FBF3E8] decoration-2"
          >
            LOOKBOOK
          </Link>
          <a
            href="/#reviews"
            onClick={() => setMobileOpen(false)}
            className="text-xs uppercase tracking-widest py-1 px-2 hover:bg-[#F0A87A] hover:text-[#FBF3E8] decoration-2"
          >
            REVIEWS
          </a>
          <a
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="text-xs uppercase tracking-widest py-1 px-2 hover:bg-[#F0A87A] hover:text-[#FBF3E8] decoration-2"
          >
            BOOK FITTING
          </a>
        </nav>
      )}
    </header>
  );
}
