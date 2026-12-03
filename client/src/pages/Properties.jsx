import { useEffect, useState } from 'react';
import API from '../api/axios';
import PropertyCard from '../components/PropertyCard';

const TYPES = ['All Properties', 'Villa', 'Apartment', 'House', 'Penthouse'];

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [selectedType, setSelectedType] = useState('All Properties');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const query =
          selectedType !== 'All Properties'
            ? `?propertyType=${encodeURIComponent(selectedType)}`
            : '';
        const { data } = await API.get(`/properties${query}`);
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.properties)
            ? data.properties
            : [];
        setProperties(list);
      } catch (err) {
        console.error('Failed to fetch properties:', err);
        setErrorMsg(err?.response?.data?.message || err.message || 'Request failed');
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [selectedType]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D8]">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059]">Portfolio</span>
          <h1 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#14281D] mt-1">
            All Residences
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedType === type
                  ? 'bg-[#14281D] text-[#F7F5F0]'
                  : 'bg-white text-[#14281D] border border-[#E5E0D8] hover:border-[#C5A059]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-96 rounded-3xl bg-white border border-[#E5E0D8] animate-pulse" />
          ))}
        </div>
      ) : errorMsg ? (
        <div className="mt-12 text-center py-16 bg-white rounded-3xl border border-[#E5E0D8]">
          <p className="font-serif-title text-2xl text-[#14281D]">{errorMsg}</p>
        </div>
      ) : properties.length === 0 ? (
        <div className="mt-12 text-center py-16 bg-white rounded-3xl border border-[#E5E0D8]">
          <p className="font-serif-title text-2xl text-[#14281D]">No properties found for this category.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}