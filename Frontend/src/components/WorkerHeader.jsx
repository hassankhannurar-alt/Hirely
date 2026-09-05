import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar, FaMapMarkerAlt } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { HiOutlineBriefcase } from "react-icons/hi";
import { Clock, Award } from "lucide-react";

const DEF_AVATAR = "https://ui-avatars.com/api/?background=0b1628&color=fff&size=600&name=";

const StarRow = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => {
      if (rating >= i + 1) return <FaStar      key={i} className="w-4 h-4 text-yellow-400" />;
      if (rating >= i + 0.5) return <FaStarHalfAlt key={i} className="w-4 h-4 text-yellow-400" />;
      return <FaRegStar key={i} className="w-4 h-4 text-gray-200" />;
    })}
  </div>
);

const WorkerHeader = ({ worker }) => {
  const name       = worker.userId?.name  || "Professional Worker";
  const profession = worker.profession    || "Skilled Worker";
  const location   = worker.location      || "Not specified";
  const rating     = worker.rating        || 0;
  const numReviews = worker.numReviews    || 0;
  const available  = worker.availability  ?? true;
  const isFeatured = worker.featured      ?? false;
  const isTopRated = rating >= 4.8;
  const experience = worker.experience    || null;
  const image      = worker.profileImage  || `${DEF_AVATAR}${encodeURIComponent(name)}`;

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">

      {/* ── Image ── */}
      <div className="w-full lg:w-[38%] shrink-0">
        <div className="relative rounded-3xl overflow-hidden shadow-xl group">
          <img
            src={image}
            alt={name}
            className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => { e.target.src = `${DEF_AVATAR}${encodeURIComponent(name)}`; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Featured */}
          {isFeatured && (
            <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#0b1628]/90 backdrop-blur-sm text-white text-xs font-sans font-bold px-3 py-1.5 rounded-full shadow-lg">
              ⭐ Featured Professional
            </span>
          )}

          {/* Availability */}
          <span className={`absolute top-4 right-4 flex items-center gap-1.5 text-xs font-sans font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm ${
            available ? "bg-emerald-500/90 text-white" : "bg-red-500/90 text-white"
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            {available ? "Available Now" : "Currently Busy"}
          </span>

          {/* Top Rated */}
          {isTopRated && (
            <span className="absolute bottom-4 left-4 flex items-center gap-1 bg-yellow-400 text-yellow-900 text-xs font-bold font-sans px-3 py-1.5 rounded-full shadow-lg">
              🏆 Top Rated
            </span>
          )}

          {/* Category pill */}
          <span className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-[#0b1628] text-xs font-sans font-semibold px-3 py-1.5 rounded-full shadow-lg">
            {worker.category?.[0] || "Professional"}
          </span>
        </div>
      </div>

      {/* ── Info ── */}
      <div className="flex-1 flex flex-col gap-5">

        {/* Name + Verified */}
        <div>
          <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 font-serif leading-tight">{name}</h1>
            <MdVerified className="text-blue-500 w-7 h-7 shrink-0" title="Verified Professional" />
          </div>
          <div className="flex items-center gap-2 text-[#0b1628] font-semibold font-sans text-base">
            <HiOutlineBriefcase className="w-4 h-4" />
            {profession}
          </div>
        </div>

        {/* Rating row */}
        <div className="flex items-center gap-3 flex-wrap">
          <StarRow rating={rating} />
          <span className="text-lg font-bold text-gray-900 font-sans">{rating.toFixed(1)}</span>
          <span className="text-sm text-gray-500 font-sans">({numReviews} Reviews)</span>
          {isTopRated && (
            <span className="flex items-center gap-1 bg-yellow-50 border border-yellow-200 text-yellow-700 text-xs font-sans font-semibold px-2.5 py-1 rounded-full">
              <Award className="w-3 h-3" /> Top Rated
            </span>
          )}
        </div>

        {/* Availability pill */}
        <div>
          <span className={`inline-flex items-center gap-2 text-sm font-sans font-semibold px-4 py-2 rounded-full border ${
            available
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-600"
          }`}>
            <span className={`w-2 h-2 rounded-full ${available ? "bg-emerald-500" : "bg-red-500"}`} />
            {available ? "🟢 Available Now" : "🔴 Currently Busy"}
          </span>
        </div>

        {/* Quick info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: <FaMapMarkerAlt className="w-4 h-4 text-rose-500" />, label: "Location", value: location, bg: "bg-rose-50" },
            { icon: <HiOutlineBriefcase className="w-4 h-4 text-blue-500" />, label: "Profession", value: profession, bg: "bg-blue-50" },
            { icon: <Clock className="w-4 h-4 text-violet-500" />, label: "Experience", value: experience ? `${experience} Years` : "Not provided", bg: "bg-violet-50" },
            { icon: <span className="text-sm">📂</span>, label: "Category", value: worker.category?.join(", ") || "General", bg: "bg-slate-50" },
          ].map(({ icon, label, value, bg }) => (
            <div key={label} className={`flex items-center gap-3 ${bg} rounded-xl px-4 py-3 border border-gray-100`}>
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                {icon}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-sans font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
                <p className="text-sm font-semibold text-gray-800 font-sans truncate">{value}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WorkerHeader;
