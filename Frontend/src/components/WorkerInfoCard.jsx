import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineBriefcase } from "react-icons/hi";
import { Clock, DollarSign, Star, MessageSquare } from "lucide-react";

// ── About ─────────────────────────────────────────────────────────────────────
export const WorkerAbout = ({ description }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
    <h2 className="text-lg font-bold text-gray-900 font-serif mb-3 flex items-center gap-2">
      <span className="w-1 h-5 bg-[#0b1628] rounded-full inline-block" />
      About
    </h2>
    <p className="text-sm text-gray-600 font-sans leading-relaxed">
      {description || "Experienced professional providing reliable and quality services with customer satisfaction as the highest priority."}
    </p>
  </div>
);

// ── Skills ────────────────────────────────────────────────────────────────────
export const WorkerSkills = ({ skills }) => {
  const list = skills ? skills.split(",").map((s) => s.trim()).filter(Boolean) : [];
  if (!list.length) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-lg font-bold text-gray-900 font-serif mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-[#0b1628] rounded-full inline-block" />
        Skills & Expertise
      </h2>
      <div className="flex flex-wrap gap-2">
        {list.map((skill, i) => (
          <span
            key={i}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-sans font-semibold px-3.5 py-1.5 rounded-full hover:bg-[#0b1628] hover:text-white hover:border-[#0b1628] transition-all duration-200 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

// ── Categories ────────────────────────────────────────────────────────────────
export const WorkerCategories = ({ categories }) => {
  if (!categories?.length) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-lg font-bold text-gray-900 font-serif mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-[#0b1628] rounded-full inline-block" />
        Categories
      </h2>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, i) => (
          <span key={i} className="bg-gray-100 text-gray-700 text-xs font-sans font-semibold px-3.5 py-1.5 rounded-full">
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
};

// ── Info Card (stats row) ─────────────────────────────────────────────────────
export const WorkerInfoCard = ({ worker }) => {
  const price    = worker.pricing?.[0] || worker.serviceCharges || 0;
  const location = worker.location     || "Not specified";
  const exp      = worker.experience   || null;
  const rating   = worker.rating       || 0;
  const reviews  = worker.numReviews   || 0;

  const stats = [
    { icon: <Star className="w-5 h-5 text-yellow-500" />,  label: "Rating",    value: `${rating.toFixed(1)} / 5.0`, bg: "bg-yellow-50",  border: "border-yellow-100" },
    { icon: <MessageSquare className="w-5 h-5 text-blue-500" />, label: "Reviews", value: `${reviews} Reviews`, bg: "bg-blue-50", border: "border-blue-100" },
    { icon: <FaMapMarkerAlt className="w-5 h-5 text-rose-500" />, label: "Location", value: location, bg: "bg-rose-50", border: "border-rose-100" },
    { icon: <DollarSign className="w-5 h-5 text-emerald-500" />, label: "Starting Price", value: `Rs. ${Number(price).toLocaleString()}`, bg: "bg-emerald-50", border: "border-emerald-100" },
    { icon: <Clock className="w-5 h-5 text-violet-500" />,  label: "Experience", value: exp ? `${exp} Years` : "Not provided", bg: "bg-violet-50", border: "border-violet-100" },
    { icon: <HiOutlineBriefcase className="w-5 h-5 text-slate-500" />, label: "Profession", value: worker.profession || "Professional", bg: "bg-slate-50", border: "border-slate-100" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-lg font-bold text-gray-900 font-serif mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-[#0b1628] rounded-full inline-block" />
        Worker Information
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map(({ icon, label, value, bg, border }) => (
          <div key={label} className={`${bg} border ${border} rounded-xl p-4 flex flex-col gap-2`}>
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm">
              {icon}
            </div>
            <p className="text-[10px] font-sans font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
            <p className="text-sm font-bold text-gray-900 font-sans leading-snug">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
