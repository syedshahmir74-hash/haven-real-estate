import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ShieldCheck, Sparkles, Compass } from 'lucide-react';
import API from '../api/axios';
import PropertyCard from '../components/PropertyCard';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('All Properties');
  const [priceRange, setPriceRange] = useState('');

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await API.get('/properties?featured=true');
        setFeatured(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set('location', location.trim());
    if (propertyType && propertyType !== 'All Properties') params.set('propertyType', propertyType);
    if (priceRange) {
      const [min, max] = priceRange.split('-');
      if (min) params.set('minPrice', min);
      if (max) params.set('maxPrice', max);
    }
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="text-left">
      <section className="relative bg-[#14281D] text-[#F7F5F0] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
          alt="HAVEN Architectural Residence"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#14281D]/70 via-[#14281D]/65 to-[#14281D]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-[#C5A059] mb-4">
              <span className="w-6 h-px bg-[#C5A059]" />
              Curated Architectural Residences
            </span>
            <h1 className="font-serif-title text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.06] text-[#F7F5F0]">
              Find Your Sanctuary of <span className="italic font-normal text-[#C5A059]">Timeless</span> Living.
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#F7F5F0]/80 max-w-xl leading-relaxed">
              Handpicked villas, sky penthouses, and serene family homes crafted with enduring architecture and private viewing concierge.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/properties"
                className="px-7 py-3.5 rounded-full bg-[#C5A059] hover:bg-[#d2b16c] text-[#14281D] text-sm font-semibold inline-flex items-center gap-2 shadow-md transition-all"
              >
                Explore Residences <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/agent"
                className="px-6 py-3.5 rounded-full border border-[#F7F5F0]/30 hover:border-[#C5A059] text-[#F7F5F0] text-sm font-medium transition-colors"
              >
                Private Advisory
              </Link>
            </div>
          </div>

          <form
            onSubmit={handleQuickSearch}
            className="mt-12 bg-[#F7F5F0] text-[#14281D] p-4 sm:p-6 rounded-3xl border border-[#E5E0D8] shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
          >
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B706B] font-medium mb-1.5">
                Location
              </label>
              <input
                type="text"
                placeholder="Karachi, DHA, Bahria..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#14281D]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B706B] font-medium mb-1.5">
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#14281D]"
              >
                <option value="All Properties">All Properties</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B706B] font-medium mb-1.5">
                Budget Range
              </label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#14281D]"
              >
                <option value="">Any Budget</option>
                <option value="0-400">Up to 4.0 Crore</option>
                <option value="400-750">4.0 – 7.5 Crore</option>
                <option value="750-2000">7.5 Crore+</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] text-[#F7F5F0] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#C5A059]" />
              <span>Search Homes</span>
            </button>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#C5A059] font-medium">
              Signature Portfolio
            </span>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-semibold text-[#14281D] mt-1">
              Featured Residences
            </h2>
          </div>
          <Link
            to="/properties"
            className="text-sm font-medium text-[#14281D] hover:text-[#C5A059] inline-flex items-center gap-1.5 transition-colors"
          >
            View All Listings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-[430px] rounded-3xl bg-white border border-[#E5E0D8] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featured.map((item) => (
              <PropertyCard key={item._id} property={item} />
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-white rounded-3xl border border-[#E5E0D8] p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-10 shadow-[0_4px_24px_-8px_rgba(20,40,29,0.06)]">
          <div className="border-t-2 border-[#C5A059] pt-5">
            <Compass className="w-6 h-6 text-[#14281D] mb-3" />
            <h3 className="font-serif-title text-2xl font-semibold text-[#14281D]">
              Architectural Curation
            </h3>
            <p className="mt-2 text-sm text-[#6B706B] leading-relaxed">
              Every home is chosen for proportions, natural light, material quality, and lasting appeal.
            </p>
          </div>
          <div className="border-t-2 border-[#C5A059] pt-5">
            <ShieldCheck className="w-6 h-6 text-[#14281D] mb-3" />
            <h3 className="font-serif-title text-2xl font-semibold text-[#14281D]">
              Verified Transparency
            </h3>
            <p className="mt-2 text-sm text-[#6B706B] leading-relaxed">
              Clear specifications, accurate pricing, and direct guidance from dedicated specialists.
            </p>
          </div>
          <div className="border-t-2 border-[#C5A059] pt-5">
            <Sparkles className="w-6 h-6 text-[#14281D] mb-3" />
            <h3 className="font-serif-title text-2xl font-semibold text-[#14281D]">
              Tailored Viewings
            </h3>
            <p className="mt-2 text-sm text-[#6B706B] leading-relaxed">
              Book private walkthroughs at a time that suits you with effortless scheduling.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}