import React from "react";
import { SearchX } from "lucide-react";

const EmptyState = ({ onClear }) => (
  <div className="col-span-full flex flex-col items-center justify-center py-24 gap-5">
    <div className="bg-gray-50 rounded-full p-8 border border-gray-100">
      <SearchX className="w-12 h-12 text-gray-300" />
    </div>
    <div className="text-center">
      <h3 className="text-xl font-bold text-gray-800 font-serif mb-2">No Workers Found</h3>
      <p className="text-sm text-gray-500 font-sans max-w-xs leading-relaxed">
        Try changing your search filters or broaden your location to find more professionals.
      </p>
    </div>
    <button
      onClick={onClear}
      className="bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold text-sm px-6 py-2.5 rounded-xl transition-all duration-200 shadow-sm"
    >
      Clear Filters
    </button>
  </div>
);

export default EmptyState;
