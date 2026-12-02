import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Calendar, Clock, MapPin, Home } from 'lucide-react';

export default function BookingConfirmation() {
  const { state } = useLocation();
  const booking = state?.booking;

  if (!booking) {
    return (
      <div className="max-w-2xl mx-auto px-4 pt-16 text-center">
        <div className="bg-white rounded-3xl border border-[#E5E0D8] p-10">
          <h1 className="font-serif-title text-3xl text-[#14281D]">No Recent Booking Found</h1>
          <Link
            to="/properties"
            className="mt-6 inline-block px-6 py-2.5 rounded-full bg-[#14281D] text-[#F7F5F0] text-sm"
          >
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-14">
      <div className="bg-white rounded-3xl border border-[#E5E0D8] p-8 sm:p-10 text-center shadow-xs">
        <CheckCircle2 className="w-14 h-14 text-[#C5A059] mx-auto mb-4" />
        <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059]">Viewing Scheduled</span>
        <h1 className="font-serif-title text-3xl sm:text-4xl font-semibold text-[#14281D] mt-1">
          Visit Request Confirmed
        </h1>
        <p className="mt-2 text-sm text-[#6B706B]">
          Thank you, <span className="font-medium text-[#14281D]">{booking.fullName}</span>. Your appointment details are below.
        </p>

        <div className="mt-8 text-left bg-[#F7F5F0] rounded-2xl p-6 space-y-3 text-sm border border-[#E5E0D8]">
          <div className="flex items-start gap-2.5">
            <Home className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
            <div>
              <span className="text-[#6B706B]">Property: </span>
              <span className="font-semibold text-[#14281D]">{booking.property?.title}</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
            <div>
              <span className="text-[#6B706B]">Location: </span>
              <span className="text-[#14281D]">{booking.property?.location}</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
            <div>
              <span className="text-[#6B706B]">Date: </span>
              <span className="font-medium text-[#14281D]">{booking.preferredDate}</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
            <div>
              <span className="text-[#6B706B]">Time Slot: </span>
              <span className="font-medium text-[#14281D]">{booking.preferredTime}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/properties"
            className="px-6 py-2.5 rounded-full bg-[#14281D] text-[#F7F5F0] text-sm font-medium"
          >
            Explore More Homes
          </Link>
          <Link
            to="/"
            className="px-6 py-2.5 rounded-full border border-[#14281D] text-[#14281D] text-sm font-medium"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}