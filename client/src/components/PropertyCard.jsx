import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, ArrowUpRight } from 'lucide-react';

export default function PropertyCard({ property }) {
  const coverImage =
    property.images?.[0] ||
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80';

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-[#E5E0D8] hover:border-[#C5A059] transition-all duration-300 shadow-[0_4px_20px_-6px_rgba(20,40,29,0.08)] hover:shadow-[0_16px_36px_-10px_rgba(20,40,29,0.16)] flex flex-col text-left">
      <div className="relative h-64 overflow-hidden bg-[#EAE5DC]">
        <img
          src={coverImage}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/45 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-medium tracking-wide bg-[#14281D] text-[#F7F5F0]">
            {property.status || 'For Sale'}
          </span>
          <span className="px-3 py-1 rounded-full text-[11px] font-medium tracking-wide bg-[#F7F5F0]/95 text-[#14281D] border border-[#E5E0D8]">
            {property.propertyType}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs text-[#14281D] font-semibold text-sm shadow-xs">
            {property.priceLabel}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif-title text-[26px] font-semibold text-[#14281D] leading-snug group-hover:text-[#1E3A2B] transition-colors">
            {property.title}
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#6B706B]">
            <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </p>

          <div className="mt-5 pt-4 border-t border-[#E5E0D8] grid grid-cols-3 gap-2 text-xs text-[#14281D]">
            <div className="flex items-center gap-1.5 bg-[#F7F5F0] px-2.5 py-2 rounded-xl">
              <BedDouble className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span className="font-medium">{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#F7F5F0] px-2.5 py-2 rounded-xl">
              <Bath className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span className="font-medium">{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#F7F5F0] px-2.5 py-2 rounded-xl">
              <Maximize2 className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span className="font-medium truncate">{property.areaSqFt?.toLocaleString()} sf</span>
            </div>
          </div>
        </div>

        <Link
          to={`/properties/${property._id}`}
          className="mt-6 w-full py-3 px-4 rounded-full bg-[#F7F5F0] group-hover:bg-[#14281D] text-[#14281D] group-hover:text-[#F7F5F0] border border-[#E5E0D8] group-hover:border-[#14281D] text-sm font-medium flex items-center justify-center gap-1.5 transition-all duration-300"
        >
          <span>View Residence</span>
          <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
        </Link>
      </div>
    </article>
  );
}