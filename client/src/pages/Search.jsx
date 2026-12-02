import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import API from '../api/axios';
import PropertyCard from '../components/PropertyCard';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    propertyType: searchParams.get('propertyType') || 'All Properties',
    status: searchParams.get('status') || '',
    furnishing: searchParams.get('furnishing') || '',
    bedrooms: searchParams.get('bedrooms') || 'Any',
    bathrooms: searchParams.get('bathrooms') || 'Any',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  });

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const runSearch = async (activeFilters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(activeFilters).forEach(([key, val]) => {
        if (val && val !== 'Any' && val !== 'All Properties') {
          params.set(key, val);
        }
      });
      setSearchParams(params);
      const { data } = await API.get(`/properties?${params.toString()}`);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSearch(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(filters);
  };

  const handleReset = () => {
    const cleared = {
      location: '',
      propertyType: 'All Properties',
      status: '',
      furnishing: '',
      bedrooms: 'Any',
      bathrooms: 'Any',
      minPrice: '',
      maxPrice: '',
    };
    setFilters(cleared);
    runSearch(cleared);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 text-left">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059]">Advanced Discovery</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#14281D] mt-1">
          Search & Filter Residences
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-[#E5E0D8] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shadow-xs"
      >
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Location / City / Title
          </label>
          <input
            type="text"
            placeholder="Karachi, Lahore, Villa..."
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Property Type
          </label>
          <select
            value={filters.propertyType}
            onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          >
            <option value="All Properties">All Properties</option>
            <option value="Villa">Villa</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Penthouse">Penthouse</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          >
            <option value="">Any Status</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
            <option value="New Listing">New Listing</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Furnishing
          </label>
          <select
            value={filters.furnishing}
            onChange={(e) => setFilters({ ...filters, furnishing: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          >
            <option value="">Any Furnishing</option>
            <option value="Furnished">Furnished</option>
            <option value="Semi-Furnished">Semi-Furnished</option>
            <option value="Unfurnished">Unfurnished</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms}
            onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          >
            <option value="Any">Any</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4+">4+</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Bathrooms
          </label>
          <select
            value={filters.bathrooms}
            onChange={(e) => setFilters({ ...filters, bathrooms: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          >
            <option value="Any">Any</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4+">4+</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Min Price (Lakh)
          </label>
          <input
            type="number"
            placeholder="e.g. 200"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
            Max Price (Lakh)
          </label>
          <input
            type="number"
            placeholder="e.g. 900"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-full border border-[#E5E0D8] text-sm text-[#6B706B] hover:text-[#14281D] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset Filters
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#14281D] hover:bg-[#1E3A2B] text-[#F7F5F0] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" /> Apply Filters
          </button>
        </div>
      </form>

      <div className="mt-10">
        <p className="text-sm text-[#6B706B] mb-6">
          Showing <span className="font-semibold text-[#14281D]">{results.length}</span> matching residences
        </p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 rounded-3xl bg-white border border-[#E5E0D8] animate-pulse" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E5E0D8]">
            <p className="font-serif-title text-2xl text-[#14281D]">No matching properties found.</p>
            <p className="text-sm text-[#6B706B] mt-1">Try adjusting your filters or resetting search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {results.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}