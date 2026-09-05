import React from "react";
import { SlidersHorizontal, X, Star, RotateCcw } from "lucide-react";

const CATEGORIES = [
  "All", "Plumber", "Electrician", "Carpenter", "Cleaner",
  "Mechanic", "Gardener", "Tutor", "AC Technician", "Painter",
];

const RATINGS = [
  { label: "3+ Stars", value: 3 },
  { label: "4+ Stars", value: 4 },
  { label: "4.5+ Stars", value: 4.5 },
];

const SORT_OPTIONS = [
  { label: "Highest Rating", value: "rating" },
  { label: "Lowest Price",   value: "price" },
  { label: "Most Reviews",   value: "reviews" },
  { label: "Newest",         value: "newest" },
];

const DEFAULT = { category: "", availableOnly: false, featuredOnly: false, minRating: 0, sortBy: "" };

const Divider = () => <div className="h-px bg-gray-100" />;

const Section = ({ title, children }) => (
  <div className="flex flex-col gap-3">
    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.12em] font-sans">{title}</p>
    {children}
  </div>
);

const Checkbox = ({ checked, onChange, label }) => (
  <label className="flex items-center gap-2.5 cursor-pointer select-none group">
    <div className="relative shrink-0">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
      <div className="w-4 h-4 border-[1.5px] border-gray-300 rounded bg-white peer-checked:bg-[#0b1628] peer-checked:border-[#0b1628] transition-all flex items-center justify-center group-hover:border-[#0b1628]/50">
        {checked && (
          <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
            <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
    <span className="text-sm text-gray-700 font-sans">{label}</span>
  </label>
);

const FilterSidebar = ({ filters, onChange, onClose, isMobile }) => {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  const hasActive = filters.category || filters.availableOnly || filters.featuredOnly || filters.minRating || filters.sortBy;

  const content = (
    <div className="flex flex-col gap-5">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#0b1628]" />
          <span className="font-bold text-gray-900 font-serif text-base">Filters</span>
          {hasActive && (
            <span className="bg-[#0b1628] text-white text-[10px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {[filters.category, filters.availableOnly, filters.featuredOnly, filters.minRating, filters.sortBy].filter(Boolean).length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {hasActive && (
            <button
              onClick={() => onChange(DEFAULT)}
              className="flex items-center gap-1 text-[11px] font-sans font-semibold text-gray-400 hover:text-[#0b1628] transition-colors px-2 py-1 rounded-lg hover:bg-gray-50"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
          {isMobile && (
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors ml-1">
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>
      </div>

      <Divider />

      {/* ── Category ── */}
      <Section title="Category">
        <div className="flex flex-col gap-1">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat || (!filters.category && cat === "All");
            return (
              <button
                key={cat}
                onClick={() => set("category", cat === "All" ? "" : cat)}
                className={`flex items-center justify-between text-left text-sm px-3 py-2 rounded-xl font-sans transition-all duration-150 ${
                  active
                    ? "bg-[#0b1628] text-white font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span>{cat}</span>
                {active && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </Section>

      <Divider />

      {/* ── Availability ── */}
      <Section title="Availability">
        <Checkbox
          checked={filters.availableOnly}
          onChange={(e) => set("availableOnly", e.target.checked)}
          label="Only Available"
        />
        <Checkbox
          checked={filters.featuredOnly}
          onChange={(e) => set("featuredOnly", e.target.checked)}
          label="Featured Only"
        />
      </Section>

      <Divider />

      {/* ── Minimum Rating ── */}
      <Section title="Minimum Rating">
        <div className="flex flex-col gap-1">
          {RATINGS.map(({ label, value }) => {
            const active = filters.minRating === value;
            return (
              <button
                key={value}
                onClick={() => set("minRating", active ? 0 : value)}
                className={`flex items-center gap-2.5 text-sm px-3 py-2 rounded-xl font-sans transition-all duration-150 ${
                  active
                    ? "bg-amber-50 text-amber-700 border border-amber-200 font-semibold"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < value ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"}`}
                    />
                  ))}
                </div>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </Section>

      <Divider />

      {/* ── Sort By ── */}
      <Section title="Sort By">
        <div className="flex flex-col gap-1">
          {SORT_OPTIONS.map(({ label, value }) => {
            const active = filters.sortBy === value;
            return (
              <button
                key={value}
                onClick={() => set("sortBy", active ? "" : value)}
                className={`flex items-center justify-between text-left text-sm px-3 py-2 rounded-xl font-sans transition-all duration-150 ${
                  active
                    ? "bg-[#0b1628] text-white font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span>{label}</span>
                {active && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </Section>

    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 flex">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        <div className="relative ml-auto w-72 h-full bg-white shadow-2xl overflow-y-auto">
          <div className="p-6">{content}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.06)] p-5 sticky top-24 overflow-y-auto max-h-[calc(100vh-7rem)]">
      {content}
    </div>
  );
};

export default FilterSidebar;
