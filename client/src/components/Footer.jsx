import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#14281D] text-[#F7F5F0] mt-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10">
        <div className="md:col-span-2">
          <span className="font-serif-title text-3xl tracking-[0.2em] font-semibold text-[#C5A059]">
            HAVEN
          </span>
          <p className="mt-3 text-sm text-[#F7F5F0]/75 max-w-md leading-relaxed">
            Curating architectural homes, refined villas, and prime residences with personalized advisory and seamless private viewings.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#C5A059] mb-4">Navigation</h4>
          <ul className="space-y-2.5 text-sm text-[#F7F5F0]/80">
            <li><Link to="/" className="hover:text-[#C5A059]">Home</Link></li>
            <li><Link to="/properties" className="hover:text-[#C5A059]">Properties</Link></li>
            <li><Link to="/search" className="hover:text-[#C5A059]">Search & Filter</Link></li>
            <li><Link to="/agent" className="hover:text-[#C5A059]">Advisor Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#C5A059] mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-[#F7F5F0]/80">
            <li>Bahria Town, Karachi</li>
            <li>concierge@haven.pk</li>
            <li>+92 300 1234567</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F7F5F0]/60 gap-2">
        <p>© {new Date().getFullYear()} HAVEN Real Estate. All rights reserved.</p>
        <p>Crafted with precision & care.</p>
      </div>
    </footer>
  );
}