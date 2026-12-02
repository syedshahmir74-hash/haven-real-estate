import { Link, NavLink } from 'react-router-dom';
import { Home, Search, Building2, UserCheck } from 'lucide-react';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `relative text-sm tracking-wide transition-colors py-1 ${
      isActive
        ? 'text-[#14281D] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#C5A059]'
        : 'text-[#6B706B] hover:text-[#14281D]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/90 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#14281D] text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-serif-title text-2xl font-semibold group-hover:scale-105 transition-transform">
            H
          </div>
          <div className="text-left">
            <span className="block font-serif-title text-2xl tracking-[0.24em] font-semibold text-[#14281D] leading-none">
              HAVEN
            </span>
            <span className="block text-[10px] uppercase tracking-[0.28em] text-[#C5A059] mt-1">
              Estates & Living
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/properties" className={linkClass}>Properties</NavLink>
          <NavLink to="/search" className={linkClass}>Search</NavLink>
          <NavLink to="/agent" className={linkClass}>Agent</NavLink>
        </nav>

        <Link
          to="/properties"
          className="px-5 py-2.5 rounded-full bg-[#14281D] hover:bg-[#1E3A2B] text-[#F7F5F0] text-xs sm:text-sm font-medium tracking-wide shadow-sm transition-all"
        >
          Explore Homes
        </Link>
      </div>

      <div className="flex md:hidden justify-around py-2.5 border-t border-[#E5E0D8] bg-[#F7F5F0] text-[11px] font-medium">
        <Link to="/" className="flex flex-col items-center gap-1 text-[#14281D]">
          <Home className="w-4 h-4 text-[#C5A059]" /> Home
        </Link>
        <Link to="/properties" className="flex flex-col items-center gap-1 text-[#14281D]">
          <Building2 className="w-4 h-4 text-[#C5A059]" /> Listings
        </Link>
        <Link to="/search" className="flex flex-col items-center gap-1 text-[#14281D]">
          <Search className="w-4 h-4 text-[#C5A059]" /> Search
        </Link>
        <Link to="/agent" className="flex flex-col items-center gap-1 text-[#14281D]">
          <UserCheck className="w-4 h-4 text-[#C5A059]" /> Agent
        </Link>
      </div>
    </header>
  );
}