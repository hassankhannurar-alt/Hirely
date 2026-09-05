import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Lock, MapPin } from "lucide-react";
import { FaStar } from "react-icons/fa";

const WorkerPricingCard = ({ worker, workerId }) => {
  const navigate   = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const price    = worker.pricing?.[0] || worker.serviceCharges || 0;
  const rating   = worker.rating    || 0;
  const reviews  = worker.numReviews || 0;
  const location = worker.location  || "Not specified";
  const available = worker.availability ?? true;

  const handleBook = () => {
    if (!isLoggedIn) navigate("/login");
    else navigate(`/booking/${workerId}`);
  };

  return (
    <div className="flex flex-col gap-4">

      {/* ── Pricing Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 flex flex-col gap-5">

        {/* Price */}
        <div>
          <p className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-widest mb-1">Starting From</p>
          <p className="text-4xl font-bold text-[#0b1628] font-serif leading-none">
            Rs. {Number(price).toLocaleString()}
          </p>
          <p className="text-xs text-gray-400 font-sans mt-1">per service / visit</p>
        </div>

        {/* Rating mini */}
        <div className="flex items-center gap-2 py-3 border-y border-gray-100">
          <FaStar className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-bold text-gray-800 font-sans">{rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400 font-sans">({reviews} reviews)</span>
          <span className={`ml-auto text-xs font-sans font-semibold px-2.5 py-1 rounded-full ${
            available ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
          }`}>
            {available ? "● Available" : "● Busy"}
          </span>
        </div>

        {/* Book button */}
        <button
          onClick={handleBook}
          className="w-full flex items-center justify-center gap-2.5 bg-[#0b1628] hover:bg-slate-700 active:scale-[0.98] text-white font-sans font-bold text-base py-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-xl"
        >
          <Calendar className="w-5 h-5" />
          {isLoggedIn ? "Book Now" : "Login to Book"}
        </button>

        {!isLoggedIn && (
          <p className="text-center text-xs text-gray-400 font-sans -mt-2">
            Sign in to book this professional
          </p>
        )}
      </div>

      {/* ── Contact Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
        <h3 className="text-sm font-bold text-gray-900 font-serif">Contact Information</h3>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-rose-500" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">Location</p>
            <p className="text-sm font-semibold text-gray-800 font-sans">{location}</p>
          </div>
        </div>

        {/* Hidden fields */}
        {[
          { label: "Phone Number", icon: "📞" },
          { label: "Email Address", icon: "✉️" },
        ].map(({ label, icon }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 text-sm">
              {icon}
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">{label}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="h-2.5 w-24 bg-gray-200 rounded blur-[3px]" />
                <Lock className="w-3 h-3 text-gray-400" />
              </div>
            </div>
            <span className="text-[10px] font-sans text-gray-400 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full">
              Book to reveal
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default WorkerPricingCard;
