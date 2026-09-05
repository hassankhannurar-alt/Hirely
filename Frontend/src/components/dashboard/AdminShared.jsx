import { ChevronLeft, ChevronRight, Search, RefreshCw } from "lucide-react";

// ── Search bar ────────────────────────────────────────────────────────────────
export const AdminSearch = ({ value, onChange, placeholder = "Search…" }) => (
  <div className="relative">
    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm font-sans text-gray-800 bg-white outline-none focus:border-[#0b1628] focus:ring-2 focus:ring-[#0b1628]/8 w-full sm:w-64 transition-all"
    />
  </div>
);

// ── Select filter ─────────────────────────────────────────────────────────────
export const AdminSelect = ({ value, onChange, options, placeholder }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-sans text-gray-700 bg-white outline-none focus:border-[#0b1628] focus:ring-2 focus:ring-[#0b1628]/8 transition-all cursor-pointer"
  >
    <option value="">{placeholder}</option>
    {options.map((o) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

// ── Pagination ────────────────────────────────────────────────────────────────
export const AdminPagination = ({ page, totalPages, onPage }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-100">
      <span className="text-xs text-gray-400 font-sans">Page {page} of {totalPages}</span>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={15} />
        </button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
          const p = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page + i - 2;
          if (p < 1 || p > totalPages) return null;
          return (
            <button
              key={p}
              onClick={() => onPage(p)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold font-sans transition-colors ${
                p === page ? "bg-[#0b1628] text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          );
        })}
        <button
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
          className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

// ── Empty state ───────────────────────────────────────────────────────────────
export const AdminEmpty = ({ icon, message }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-3 text-gray-400">
      {icon}
    </div>
    <p className="text-sm font-semibold text-gray-500 font-sans">{message}</p>
  </div>
);

// ── Error state ───────────────────────────────────────────────────────────────
export const AdminError = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <p className="text-sm text-red-500 font-sans mb-3">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="flex items-center gap-2 text-sm font-semibold font-sans text-[#0b1628] hover:underline"
      >
        <RefreshCw size={14} /> Retry
      </button>
    )}
  </div>
);

// ── Table skeleton ────────────────────────────────────────────────────────────
export const TableSkeleton = ({ cols = 5, rows = 6 }) => (
  <div className="animate-pulse">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex gap-4 px-5 py-4 border-b border-gray-50">
        {Array.from({ length: cols }).map((_, j) => (
          <div key={j} className="h-4 bg-gray-100 rounded flex-1" />
        ))}
      </div>
    ))}
  </div>
);

// ── Section header ────────────────────────────────────────────────────────────
export const SectionHeader = ({ title, count }) => (
  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
    <h2 className="text-base font-bold text-gray-900 font-serif flex items-center gap-2">
      <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
      {title}
    </h2>
    {count !== undefined && (
      <span className="text-xs text-gray-400 font-sans">{count} total</span>
    )}
  </div>
);
