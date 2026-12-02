import { useEffect, useState } from 'react';
import {
  PlusCircle,
  CalendarCheck,
  MapPin,
  Clock,
  Mail,
  Phone,
  Trash2,
  Building2,
} from 'lucide-react';
import API from '../api/axios';

const initialPropertyForm = {
  title: '',
  location: '',
  priceLabel: '',
  priceInLakhs: '',
  propertyType: 'Villa',
  status: 'For Sale',
  furnishing: 'Furnished',
  bedrooms: 3,
  bathrooms: 3,
  areaSqFt: '',
  featured: false,
  imageUrl: '',
  description: '',
  highlightsText: '',
};

export default function Manage() {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [form, setForm] = useState(initialPropertyForm);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadAll = async () => {
    setLoadingData(true);
    try {
      const [propRes, bookRes] = await Promise.allSettled([
        API.get('/properties'),
        API.get('/bookings'),
      ]);

      setProperties(
        propRes.status === 'fulfilled' && Array.isArray(propRes.value.data)
          ? propRes.value.data
          : []
      );
      setBookings(
        bookRes.status === 'fulfilled' && Array.isArray(bookRes.value.data)
          ? bookRes.value.data
          : []
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleCreateProperty = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      const payload = {
        title: form.title.trim(),
        location: form.location.trim(),
        priceLabel: form.priceLabel.trim(),
        priceInLakhs: Number(form.priceInLakhs) || 0,
        propertyType: form.propertyType,
        status: form.status,
        furnishing: form.furnishing,
        bedrooms: Number(form.bedrooms) || 1,
        bathrooms: Number(form.bathrooms) || 1,
        areaSqFt: Number(form.areaSqFt) || 1000,
        featured: Boolean(form.featured),
        images: form.imageUrl.trim() ? [form.imageUrl.trim()] : [],
        description: form.description.trim(),
        highlights: form.highlightsText
          .split(',')
          .map((h) => h.trim())
          .filter(Boolean),
      };

      const { data } = await API.post('/properties', payload);
      setProperties((prev) => [data, ...prev]);
      setFeedback({
        type: 'success',
        message: 'New residence published to HAVEN listings.',
      });
      setForm(initialPropertyForm);
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Could not add property. Check backend server.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProperty = async (id) => {
    try {
      await API.delete(`/properties/${id}`);
      setProperties((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 text-left space-y-14">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#C5A059] font-medium">
          Operations & Concierge
        </span>
        <h1 className="font-serif-title text-4xl sm:text-5xl font-semibold text-[#14281D] mt-1">
          Listings & Viewing Bookings
        </h1>
      </div>

      {/* Add New Residence */}
      <section className="bg-white rounded-3xl border border-[#E5E0D8] p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 mb-6">
          <PlusCircle className="w-5 h-5 text-[#C5A059]" />
          <h2 className="font-serif-title text-2xl sm:text-3xl font-semibold text-[#14281D]">
            Add New Residence
          </h2>
        </div>

        {feedback.message && (
          <div
            className={`mb-6 p-4 rounded-2xl text-sm ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleCreateProperty} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Residence Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. The Courtyard Villa"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Location *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Phase 8, DHA Karachi"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Display Price Label *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. PKR 6.8 Crore"
              value={form.priceLabel}
              onChange={(e) => setForm({ ...form, priceLabel: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Price in Lakhs (for filter) *
            </label>
            <input
              type="number"
              required
              placeholder="e.g. 680"
              value={form.priceInLakhs}
              onChange={(e) => setForm({ ...form, priceInLakhs: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Property Type
            </label>
            <select
              value={form.propertyType}
              onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            >
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Penthouse">Penthouse</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Status & Furnishing
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              >
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
                <option value="New Listing">New Listing</option>
              </select>
              <select
                value={form.furnishing}
                onChange={(e) => setForm({ ...form, furnishing: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              >
                <option value="Furnished">Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Beds / Baths / Area (sq ft) *
            </label>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min="1"
                required
                placeholder="Beds"
                value={form.bedrooms}
                onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
              <input
                type="number"
                min="1"
                required
                placeholder="Baths"
                value={form.bathrooms}
                onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
              <input
                type="number"
                min="100"
                required
                placeholder="Sq Ft"
                value={form.areaSqFt}
                onChange={(e) => setForm({ ...form, areaSqFt: e.target.value })}
                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Cover Image URL
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Highlights (comma separated)
            </label>
            <input
              type="text"
              placeholder="Private Pool, Double-Height Lounge, Solar Backup, Smart Security"
              value={form.highlightsText}
              onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs uppercase tracking-wider text-[#6B706B] mb-1.5">
              Description *
            </label>
            <textarea
              rows="3"
              required
              placeholder="Describe architectural details, neighborhood, and living experience..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex items-center gap-2.5 text-sm text-[#14281D] cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 accent-[#14281D]"
              />
              <span>Feature this property on the Home Page</span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3 rounded-full bg-[#14281D] hover:bg-[#1E3A2B] text-[#F7F5F0] text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Publishing...' : 'Publish Residence'}
            </button>
          </div>
        </form>
      </section>

      {/* Active Listings */}
      <section className="bg-white rounded-3xl border border-[#E5E0D8] p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 mb-6">
          <Building2 className="w-5 h-5 text-[#C5A059]" />
          <h2 className="font-serif-title text-2xl sm:text-3xl font-semibold text-[#14281D]">
            Active Listings ({properties.length})
          </h2>
        </div>

        {loadingData ? (
          <div className="h-28 rounded-2xl bg-[#F7F5F0] animate-pulse" />
        ) : properties.length === 0 ? (
          <p className="text-sm text-[#6B706B]">
            No listings in database yet. Run <code>node seed.js</code> in <code>server</code> or add one above.
          </p>
        ) : (
          <div className="divide-y divide-[#E5E0D8]">
            {properties.map((item) => (
              <div
                key={item._id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-serif-title text-xl font-semibold text-[#14281D]">
                    {item.title}{' '}
                    <span className="text-xs font-sans font-normal text-[#C5A059] ml-1">
                      ({item.propertyType} • {item.priceLabel})
                    </span>
                  </p>
                  <p className="text-xs text-[#6B706B]">{item.location}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteProperty(item._id)}
                  className="self-start sm:self-auto px-3.5 py-2 rounded-full border border-[#E5E0D8] hover:border-red-300 hover:bg-red-50 text-xs text-red-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Scheduled Viewing Bookings */}
      <section className="bg-white rounded-3xl border border-[#E5E0D8] p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 mb-6">
          <CalendarCheck className="w-5 h-5 text-[#C5A059]" />
          <h2 className="font-serif-title text-2xl sm:text-3xl font-semibold text-[#14281D]">
            Scheduled Private Visits ({bookings.length})
          </h2>
        </div>

        {loadingData ? (
          <div className="h-28 rounded-2xl bg-[#F7F5F0] animate-pulse" />
        ) : bookings.length === 0 ? (
          <p className="text-sm text-[#6B706B]">No private viewing requests yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#E5E0D8] space-y-2 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#14281D] text-base">{b.fullName}</span>
                  <span className="px-3 py-1 rounded-full text-xs bg-[#14281D] text-[#F7F5F0]">
                    {b.preferredDate}
                  </span>
                </div>

                <p className="font-serif-title text-xl text-[#14281D]">
                  {b.property?.title || 'Residence'}
                </p>

                {b.property?.location && (
                  <p className="flex items-center gap-1.5 text-xs text-[#6B706B]">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> {b.property.location}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#6B706B]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> {b.preferredTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]" /> {b.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#C5A059]" /> {b.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}