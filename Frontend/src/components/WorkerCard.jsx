import React from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { FaStar, FaStarHalfAlt, FaRegStar, FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineBriefcase } from "react-icons/hi";

const DEFAULT_AVATAR = "https://ui-avatars.com/api/?background=0b1628&color=fff&size=200&name=";

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i)
      stars.push(<FaStar key={i} className="text-yellow-400 w-3.5 h-3.5" />);
    else if (rating >= i - 0.5)
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-400 w-3.5 h-3.5" />);
    else
      stars.push(<FaRegStar key={i} className="text-gray-200 w-3.5 h-3.5" />);
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
};

const WorkerCard = ({ worker }) => {
  const navigate   = useNavigate();

  const name       = worker?.userId?.name  || "Professional Worker";
  const profession = worker?.profession    || worker?.skills || "Skilled Worker";
  const skills     = worker?.skills        || "General";
  const category   = worker?.category?.[0] || "General";
  const location   = worker?.location      || "Not specified";
  const rating     = worker?.rating        || 0;
  const numReviews = worker?.numReviews    || 0;
  const price      = worker?.pricing?.[0]  || 0;
  const available  = worker?.availability  ?? true;
  const isFeatured = worker?.featured      ?? false;
  const isTopRated = rating >= 4.8;
  const image      = worker?.profileImage
    ? worker.profileImage
    : `${DEFAULT_AVATAR}${encodeURIComponent(name)}`;

  const handleBook = () => {
    if (!isAuthenticated()) navigate("/login", { state: { booking: true } });
    else navigate(`/booking/${worker._id}`);
  };

  return (
    <div className="group bg-white rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 hover:border-gray-200 hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col">

      {/* ── Image ── */}
      <div className="relative overflow-hidden h-48">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = `${DEFAULT_AVATAR}${encodeURIComponent(name)}`; }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Featured badge — top left */}
        {isFeatured && (
          <span className="absolute top-3 left-3 flex items-center gap-1 bg-[#0b1628]/90 backdrop-blur-sm text-white text-[11px] font-sans font-bold px-2.5 py-1 rounded-full shadow-sm">
            ⭐ Featured
          </span>
        )}

        {/* Availability — top right */}
        <span className={`absolute top-3 right-3 flex items-center gap-1 text-[11px] font-sans font-semibold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-sm ${
          available
            ? "bg-emerald-500/90 text-white"
            : "bg-red-500/90 text-white"
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-white/80 inline-block" />
          {available ? "Available" : "Busy"}
        </span>

        {/* Top Rated — bottom left */}
        {isTopRated && (
          <span className="absolute bottom-3 left-3 flex items-center gap-1 bg-yellow-400 text-yellow-900 text-[11px] font-bold font-sans px-2.5 py-1 rounded-full shadow-sm">
            🏆 Top Rated
          </span>
        )}

        {/* Category — bottom right */}
        <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-[#0b1628] text-[11px] font-sans font-semibold px-2.5 py-1 rounded-full shadow-sm">
          {category}
        </span>
      </div>

      {/* ── Body ── */}
      <div className="p-5 flex flex-col gap-2.5 flex-1">

        {/* Name */}
        <div className="flex items-center gap-1.5">
          <h3 className="font-bold text-gray-900 text-[15px] font-serif truncate leading-snug">{name}</h3>
        </div>

        {/* Profession */}
        <div className="flex items-center gap-1.5">
          <HiOutlineBriefcase className="text-[#0b1628] w-3.5 h-3.5 shrink-0" />
          <p className="text-sm text-[#0b1628] font-semibold font-sans truncate">{profession}</p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {skills.split(",").slice(0, 3).map((s, i) => (
            <span key={i} className="bg-slate-50 border border-slate-200 text-slate-600 text-[11px] font-sans px-2 py-0.5 rounded-full">
              {s.trim()}
            </span>
          ))}
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-500 text-sm font-sans">
          <FaMapMarkerAlt className="text-[#0b1628]/60 w-3 h-3 shrink-0" />
          <span className="truncate text-xs">{location}</span>
        </div>

        {/* Rating row */}
        <div className="flex items-center gap-2">
          <StarRating rating={rating} />
          <span className="text-sm font-bold text-gray-800 font-sans">{rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400 font-sans">({numReviews} reviews)</span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + Buttons */}
        <div className="border-t border-gray-100 pt-4 mt-1">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wide">Starting from</p>
              <p className="text-base font-bold text-[#0b1628] font-serif leading-tight">
                Rs. {price.toLocaleString()}
              </p>
            </div>
          </div>
          {/* Equal-width buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate(`/worker/${worker._id}`)}
              className="flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-gray-100 active:scale-95 border border-gray-200 hover:border-gray-300 text-gray-700 text-xs font-sans font-semibold py-2.5 rounded-xl transition-all duration-200"
            >
              View Profile
            </button>
            <button
              onClick={handleBook}
              className="flex items-center justify-center gap-1.5 bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white text-xs font-sans font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Book Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WorkerCard;
