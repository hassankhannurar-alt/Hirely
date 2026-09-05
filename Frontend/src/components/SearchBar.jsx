import React from "react";
import { Search, MapPin, X } from "lucide-react";

const SearchBar = ({ skills, location, onSkillsChange, onLocationChange, onSearch, onClear }) => {
  const handleKey = (e) => {
    if (e.key === "Enter") onSearch();
  };

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.12)] border border-white/20 p-2 flex flex-col sm:flex-row gap-2">

      {/* Skills input */}
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Skill or profession (e.g. Plumber)"
          value={skills}
          onChange={(e) => onSkillsChange(e.target.value)}
          onKeyDown={handleKey}
          className="w-full pl-11 pr-4 py-3.5 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-400 font-sans"
        />
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px bg-gray-200 my-2" />

      {/* Location input */}
      <div className="relative flex-1">
        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Location (e.g. Lahore, Karachi)"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          onKeyDown={handleKey}
          className="w-full pl-11 pr-4 py-3.5 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-400 font-sans"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 shrink-0 p-1">
        {(skills || location) && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-sans font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
        <button
          onClick={onSearch}
          className="flex items-center gap-2 bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold text-sm px-6 py-2.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap"
        >
          <Search className="w-4 h-4" />
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
