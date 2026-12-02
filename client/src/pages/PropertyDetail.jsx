import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, CheckCircle2, Calendar, ArrowLeft } from 'lucide-react';
import API from '../api/axios';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '11:00 AM',
    message: '',
  });

  useEffect(() => {
    const fetchProperty = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/properties/${id}`);
        setProperty(data);
      } catch (err) {
        setError('Could not load property details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const { data } = await API.post('/bookings', {
        property: property._id,
        ...form,
      });
      navigate('/booking-confirmation', { state: { booking: data } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit visit request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="h-96 rounded-3xl bg-white border border-[#E5E0D8] animate-pulse" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
        <p className="font-serif-title text-3xl text-[#14281D]">{error || 'Property not found'}</p>
        <Link to="/properties" className="mt-4 inline-block text-sm underline text-[#14281D]">
          Back to Properties
        </Link>
      </div>
    );
  }

  const gallery = property.images?.length
    ? property.images
    : ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-left">
      <Link
        to="/properties"
        className="inline-flex items-center gap-1.5 text-sm text-[#6B706B] hover:text-[#14281D] mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Residences
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#14281D] text-[#F7F5F0]">
              {property.status}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white border border-[#E5E0D8] text-[#14281D]">
              {property.propertyType} • {property.furnishing}
            </span>
          </div>
          <h1 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#14281D]">
            {property.title}
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#6B706B]">
            <MapPin className="w-4 h-4 text-[#C5A059]" /> {property.location}
          </p>
        </div>

        <div className="text-left md:text-right">
          <span className="text-xs uppercase tracking-wider text-[#6B706B]">Asking Price</span>
          <p className="font-serif-title text-3xl font-bold text-[#14281D]">{property.priceLabel}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-12">
        <div className="lg:col-span-3 h-80 sm:h-[460px] rounded-3xl overflow-hidden border border-[#E5E0D8] bg-white">
          <img
            src={gallery[activeImg]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex lg:flex-col gap-3 overflow-x-auto">
          {gallery.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImg(idx)}
              className={`h-24 sm:h-36 w-36 lg:w-full shrink-0 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                activeImg === idx ? 'border-[#C5A059]' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={imgUrl} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-[#E5E0D8] p-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <BedDouble className="w-5 h-5 text-[#C5A059] mx-auto mb-1" />
              <p className="font-semibold text-[#14281D]">{property.bedrooms} Bedrooms</p>
            </div>
            <div>
              <Bath className="w-5 h-5 text-[#C5A059] mx-auto mb-1" />
              <p className="font-semibold text-[#14281D]">{property.bathrooms} Bathrooms</p>
            </div>
            <div>
              <Maximize2 className="w-5 h-5 text-[#C5A059] mx-auto mb-1" />
              <p className="font-semibold text-[#14281D]">{property.areaSqFt?.toLocaleString()} Sq Ft</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E5E0D8] p-7">
            <h2 className="font-serif-title text-2xl font-semibold text-[#14281D] mb-3">
              About This Residence
            </h2>
            <p className="text-sm text-[#6B706B] leading-relaxed">{property.description}</p>

            {property.highlights?.length > 0 && (
              <div className="mt-7 pt-6 border-t border-[#E5E0D8]">
                <h3 className="font-serif-title text-xl font-semibold text-[#14281D] mb-4">
                  Key Highlights & Amenities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#14281D]">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#E5E0D8] p-7 shadow-xs">
          <div className="flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-widest mb-1">
            <Calendar className="w-4 h-4" /> Private Viewing
          </div>
          <h2 className="font-serif-title text-2xl font-semibold text-[#14281D] mb-5">
            Schedule a Visit
          </h2>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs">{error}</div>
          )}

          <form onSubmit={handleBooking} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1">
                  Time Slot *
                </label>
                <select
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
                >
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1">
                Notes (Optional)
              </label>
              <textarea
                rows="3"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#14281D] hover:bg-[#1E3A2B] text-[#F7F5F0] text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Confirming...' : 'Request Private Viewing'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}