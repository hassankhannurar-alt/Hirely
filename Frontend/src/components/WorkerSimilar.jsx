import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

const DEF_AVATAR = "https://ui-avatars.com/api/?background=0b1628&color=fff&size=300&name=";

const WorkerSimilar = ({ workers, visible }) => {
  const navigate = useNavigate();
  if (!workers.length) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-gray-900 font-serif flex items-center gap-2">
          <span className="w-1 h-5 bg-[#0b1628] rounded-full inline-block" />
          Similar Professionals
        </h2>
        <Link to="/find-workers" className="text-xs font-sans font-semibold text-[#0b1628] hover:underline">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {workers.map((w, i) => {
          const name  = w.userId?.name || "Professional";
          const image = w.profileImage || `${DEF_AVATAR}${encodeURIComponent(name)}`;
          const rating = w.rating || 0;

          return (
            <div
              key={w._id}
              onClick={() => navigate(`/worker/${w._id}`)}
              className="group bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              style={{
                opacity:    visible ? 1 : 0,
                transform:  visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s cubic-bezier(.22,1,.36,1) ${i * 0.1}s, transform 0.5s cubic-bezier(.22,1,.36,1) ${i * 0.1}s`,
              }}
            >
              <div className="relative h-28 overflow-hidden">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = `${DEF_AVATAR}${encodeURIComponent(name)}`; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span className={`absolute top-2 right-2 text-[10px] font-sans font-bold px-2 py-0.5 rounded-full ${
                  w.availability ? "bg-emerald-500/90 text-white" : "bg-red-500/90 text-white"
                }`}>
                  {w.availability ? "Available" : "Busy"}
                </span>
              </div>
              <div className="p-3 flex flex-col gap-1.5">
                <p className="text-xs font-bold text-gray-900 font-serif truncate">{name}</p>
                <p className="text-[11px] text-[#0b1628] font-semibold font-sans truncate">{w.profession || "Professional"}</p>
                <div className="flex items-center gap-1">
                  <FaStar className="w-3 h-3 text-yellow-400" />
                  <span className="text-[11px] font-bold text-gray-700 font-sans">{rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 font-sans">
                  <FaMapMarkerAlt className="w-2.5 h-2.5 text-[#0b1628]/50 shrink-0" />
                  <span className="truncate">{w.location || "N/A"}</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/worker/${w._id}`); }}
                  className="mt-1 w-full text-[11px] font-sans font-semibold bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white py-1.5 rounded-lg transition-all duration-200"
                >
                  View Profile
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkerSimilar;
