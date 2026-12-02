import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import API from '../api/axios';
import PropertyCard from '../components/PropertyCard';

export default function AgentProfile() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgent = async () => {
      try {
        const res = await API.get('/agents');
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAgent();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="h-72 rounded-3xl bg-white border border-[#E5E0D8] animate-pulse" />
      </div>
    );
  }

  if (!data?.agent) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
        <p className="font-serif-title text-2xl text-[#14281D]">Agent profile unavailable.</p>
      </div>
    );
  }

  const { agent, properties = [] } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 text-left">
      <div className="bg-white rounded-3xl border border-[#E5E0D8] p-7 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <img
          src={agent.image}
          alt={agent.name}
          className="w-full h-72 object-cover rounded-2xl border border-[#E5E0D8]"
        />
        <div className="md:col-span-2">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059]">{agent.role}</span>
          <h1 className="font-serif-title text-4xl font-semibold text-[#14281D] mt-1">
            {agent.name}
          </h1>
          <p className="mt-4 text-sm text-[#6B706B] leading-relaxed">{agent.bio}</p>

          <div className="mt-6 flex flex-wrap gap-5 text-sm text-[#14281D]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C5A059]" /> {agent.office}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#C5A059]" /> {agent.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-[#C5A059]" /> {agent.email}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="font-serif-title text-3xl font-semibold text-[#14281D] mb-7">
          Represented Residences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {properties.map((prop) => (
            <PropertyCard key={prop._id} property={prop} />
          ))}
        </div>
      </div>
    </div>
  );
}