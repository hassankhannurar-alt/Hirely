import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar, FaMapMarkerAlt } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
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
      stars.push(<FaRegStar key={i} className="text-yellow-300 w-3.5 h-3.5" />);
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
};

const WorkerCard = ({ worker }) => {
  const name       = worker?.userId?.name || "Professional Worker";
  const profession = worker?.profession   || worker?.skills || "Skilled Worker";
  const skills     = worker?.skills       || "General";
  const category   = worker?.category?.[0] || "General";
  const location   = worker?.location     || "Not specified";
  const rating     = worker?.rating       || 0;
  const numReviews = worker?.numReviews   || 0;
  const price      = worker?.pricing?.[0] || 0;
  const available  = worker?.availability ?? true;
  const isTopRated = rating >= 4.8;
  const image      = worker?.profileImage
    ? worker.profileImage
    : `${DEFAULT_AVATAR}${encodeURIComponent(name)}`;

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl border border-gray-100 hover:-translate-y-2 transition-all duration-400 overflow-hidden flex flex-col">

      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { e.target.src = `${DEFAULT_AVATAR}${encodeURIComponent(name)}`; }}
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

        {/* Featured badge — top left */}
        <span className="absolute top-3 left-3 bg-[#0b1628] text-white text-xs font-sans font-semibold px-2.5 py-1 rounded-full">
          ⭐ Featured
        </span>

        {/* Availability badge — top right */}
        <span className={`absolute top-3 right-3 text-xs font-semibold font-sans px-2.5 py-1 rounded-full ${
          available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
        }`}>
          {available ? "● Available" : "● Busy"}
        </span>

        {/* Top Rated badge — bottom left */}
        {isTopRated && (
          <span className="absolute bottom-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold font-sans px-2.5 py-1 rounded-full">
            🏆 Top Rated
          </span>
        )}

        {/* Category — bottom right */}
        <span className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm text-[#0b1628] text-xs font-sans font-medium px-2.5 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">

        {/* Name + Verified */}
        <div className="flex items-center gap-1.5">
          <h3 className="font-bold text-gray-900 text-base font-serif truncate">{name}</h3>
          <MdVerified className="text-blue-500 w-4 h-4 shrink-0" title="Verified" />
        </div>

        {/* Profession */}
        <div className="flex items-center gap-1.5 -mt-1">
          <HiOutlineBriefcase className="text-[#0b1628] w-4 h-4 shrink-0" />
          <p className="text-sm text-[#0b1628] font-semibold font-sans truncate">{profession}</p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {skills.split(",").slice(0, 3).map((s, i) => (
            <span key={i} className="bg-slate-100 text-slate-600 text-xs font-sans px-2.5 py-0.5 rounded-full">
              {s.trim()}
            </span>
          ))}
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-500 text-sm font-sans">
          <FaMapMarkerAlt className="text-[#0b1628] w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={rating} />
          <span className="text-sm font-bold text-gray-800 font-sans">{rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400 font-sans">({numReviews} reviews)</span>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 mt-auto pt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-sans">Starting from</p>
            <p className="text-base font-bold text-[#0b1628] font-serif">
              Rs. {price.toLocaleString()}
            </p>
          </div>
          <button className="bg-[#0b1628] hover:bg-slate-600 active:scale-95 text-white text-sm font-sans font-semibold px-4 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md">
            View Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default WorkerCard;
