// Restored left-aligned 6-column editorial footer in Midnight Ink (#3F1D38), Alabaster Silk (#FBF3E8), and Royal Peacock Teal (#F0A87A).
import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#3F1D38] text-[#FBF3E8] pt-16 sm:pt-20 pb-8 px-5 sm:px-8 overflow-hidden border-t-4 border-[#F0A87A]">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 pb-16 border-b border-[#FBF3E8]/15 text-xs tracking-widest uppercase">
        <div className="space-y-2.5">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
            ATELIER
          </p>
          <p className="text-[11px] text-[#FBF3E8]/85 leading-relaxed">
            G6 CREATIONS
            <br />
            FOUNDED BY GOWTHAMY
            <br />
            KILINOCHCHI, SRI LANKA
            <br />
            &copy; {year}
          </p>
        </div>

        <div className="space-y-2.5">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
            SERVICES
          </p>
          <ul className="space-y-1.5">
            <li>
              <Link to="/services" className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2">
                ALL SERVICES
              </Link>
            </li>
            <li>
              <Link
                to="/services/bridal-lehengas-trousseau"
                className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2"
              >
                BRIDAL TROUSSEAU
              </Link>
            </li>
            <li>
              <Link
                to="/services/custom-saree-blouses"
                className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2"
              >
                SAREE BLOUSES
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
            ARCHIVE
          </p>
          <ul className="space-y-1.5">
            <li>
              <Link to="/projects" className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2">
                LOOKBOOK
              </Link>
            </li>
            <li>
              <a href="/#about" className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2">
                ABOUT GOWTHAMY
              </a>
            </li>
            <li>
              <a href="/#reviews" className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2">
                CLIENT NOTES
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
            SOCIAL
          </p>
          <ul className="space-y-1.5">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2"
              >
                INSTAGRAM
              </a>
            </li>
            <li>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2"
              >
                PINTEREST
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
            STUDIO
          </p>
          <p className="text-[11px] text-[#FBF3E8]/85 leading-relaxed">
            14 ROSE GARDEN LANE
            <br />
            TUE — SUN
            <br />
            10:30 — 19:00
          </p>
        </div>

        <div className="space-y-2.5">
          <p className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2 py-0.5 text-[10px] font-bold">
            SYSTEM
          </p>
          <ul className="space-y-1.5">
            <li>
              <a href="/#contact" className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2">
                BOOK FITTING
              </a>
            </li>
            <li>
              <Link to="/admin/login" className="hover:text-[#FBF3E8]/70 hover:line-through decoration-[#F0A87A] decoration-2">
                ADMIN LOGIN
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 overflow-hidden select-none">
        <p className="font-display text-[clamp(2rem,9vw,11rem)] uppercase text-[#FBF3E8]/15 leading-[0.96] tracking-[-0.03em] whitespace-nowrap">
          G6 CREATIONS
        </p>
      </div>
    </footer>
  );
}
