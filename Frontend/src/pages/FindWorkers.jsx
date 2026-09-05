import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  SlidersHorizontal,
  AlertTriangle,
  RefreshCw,
  Users,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import WorkerCard from "../components/WorkerCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";
import { getAllWorkers, searchWorkers } from "../services/workerApi";

const DEFAULT_FILTERS = {
  category: "",
  availableOnly: false,
  featuredOnly: false,
  minRating: 0,
  sortBy: "",
};

const applyFilters = (workers, filters) => {
  let list = [...workers];
  if (filters.category)
    list = list.filter((w) => w.category?.includes(filters.category));
  if (filters.availableOnly) list = list.filter((w) => w.availability === true);
  if (filters.featuredOnly) list = list.filter((w) => w.featured === true);
  if (filters.minRating)
    list = list.filter((w) => (w.rating || 0) >= filters.minRating);
  if (filters.sortBy === "rating")
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  if (filters.sortBy === "price")
    list.sort((a, b) => (a.pricing?.[0] || 0) - (b.pricing?.[0] || 0));
  if (filters.sortBy === "reviews")
    list.sort((a, b) => (b.numReviews || 0) - (a.numReviews || 0));
  if (filters.sortBy === "newest")
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return list;
};

const ErrorState = ({ onRetry }) => (
  <div className="flex flex-col items-center justify-center py-24 gap-5">
    <div className="bg-red-50 rounded-full p-8 border border-red-100">
      <AlertTriangle className="w-12 h-12 text-red-400" />
    </div>
    <div className="text-center">
      <h3 className="text-xl font-bold text-gray-800 font-serif mb-2">
        Failed to Load Workers
      </h3>
      <p className="text-sm text-gray-500 font-sans max-w-xs leading-relaxed">
        Something went wrong. Please check your connection and try again.
      </p>
    </div>
    <button
      onClick={onRetry}
      className="flex items-center gap-2 bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold text-sm px-6 py-2.5 rounded-xl transition-all duration-200 shadow-sm"
    >
      <RefreshCw className="w-4 h-4" />
      Try Again
    </button>
  </div>
);

const FindWorkers = () => {
  const [allWorkers, setAllWorkers] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [totalAll, setTotalAll] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  const [skillInput, setSkillInput] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [isSearchMode, setIsSearchMode] = useState(false);

  const bodyRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.02 },
    );
    if (bodyRef.current) obs.observe(bodyRef.current);
    return () => obs.disconnect();
  }, []);

  const fetchAll = useCallback(async (p = 1) => {
    setLoading(true);
    setError(false);
    try {
      const data = await getAllWorkers(p);
      setAllWorkers(data.workers || []);
      setTotalAll(data.total || 0);
      setTotalPages(data.totalPages || 1);
      setPage(p);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = async () => {
    if (!skillInput.trim() && !locationInput.trim()) {
      setIsSearchMode(false);
      fetchAll(1);
      return;
    }
    setLoading(true);
    setError(false);
    setIsSearchMode(true);
    setPage(1);
    try {
      const data = await searchWorkers({
        skills: skillInput,
        location: locationInput,
      });
      setAllWorkers(data.workers || []);
      setTotalAll(data.workers?.length || 0);
      setTotalPages(1);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSkillInput("");
    setLocationInput("");
    setFilters(DEFAULT_FILTERS);
    setIsSearchMode(false);
    fetchAll(1);
  };

  useEffect(() => {
    fetchAll(1);
  }, [fetchAll]);

  useEffect(() => {
    setDisplayed(applyFilters(allWorkers, filters));
  }, [allWorkers, filters]);

  const handlePageChange = (p) => {
    if (!isSearchMode) fetchAll(p);
    else setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-serif">
      {/* ── Hero + Search ── */}
      <div className="bg-[#0b1628] relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/[0.04] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-white/[0.04] blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-32 rounded-full bg-slate-700/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 relative z-10">
          {/* Badge + Heading */}
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-white/80 text-xs font-sans font-semibold px-4 py-1.5 rounded-full mb-5 tracking-widest uppercase border border-white/10">
              🔍 Browse Professionals
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
              Find Trusted Professionals
            </h1>
            <p className="text-slate-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Search verified workers based on skills, location and ratings.
            </p>
          </div>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 mb-8">
            {[
              ["500+", "Verified Workers"],
              ["4.8★", "Avg Rating"],
              ["1,200+", "Jobs Done"],
            ].map(([num, lbl]) => (
              <div key={lbl} className="text-center">
                <p className="text-white font-bold text-lg font-serif leading-none">
                  {num}
                </p>
                <p className="text-slate-400 text-xs font-sans mt-0.5">{lbl}</p>
              </div>
            ))}
          </div>

          {/* Search bar */}
          <div className="max-w-3xl mx-auto">
            <SearchBar
              skills={skillInput}
              location={locationInput}
              onSkillsChange={setSkillInput}
              onLocationChange={setLocationInput}
              onSearch={handleSearch}
              onClear={handleClear}
            />
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div
        ref={bodyRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 py-8"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition:
            "opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1)",
        }}
      >
        {/* ── Results bar ── */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            {loading ? (
              <div className="h-4 w-48 bg-gray-200 rounded-lg animate-pulse" />
            ) : (
              <p className="text-sm font-sans text-gray-500">
                Showing{" "}
                <span className="font-bold text-gray-900">
                  {displayed.length}
                </span>
                {totalAll > 0 && !isSearchMode && (
                  <>
                    {" "}
                    of{" "}
                    <span className="font-bold text-gray-900">{totalAll}</span>
                  </>
                )}{" "}
                Professional{displayed.length !== 1 ? "s" : ""}
                {isSearchMode && (skillInput || locationInput) && (
                  <span className="text-gray-400 ml-1">
                    for "
                    {[skillInput, locationInput].filter(Boolean).join(", ")}"
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Mobile filter button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 hover:border-[#0b1628]/30 hover:bg-gray-50 text-gray-700 font-sans font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* ── 25 / 75 Layout ── */}
        <div className="flex gap-7 items-start">
          {/* Sidebar — 25% */}
          <aside className="hidden lg:block w-[260px] xl:w-[280px] shrink-0">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              isMobile={false}
            />
          </aside>

          {/* Grid — 75% */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <LoadingSkeleton count={6} />
            ) : error ? (
              <ErrorState
                onRetry={() => (isSearchMode ? handleSearch() : fetchAll(page))}
              />
            ) : displayed.length === 0 ? (
              <EmptyState onClear={handleClear} />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {displayed.map((worker, i) => (
                    <div
                      key={worker._id}
                      style={{
                        opacity: visible ? 1 : 0,
                        transform: visible
                          ? "translateY(0)"
                          : "translateY(24px)",
                        transition: `opacity 0.55s cubic-bezier(.22,1,.36,1) ${i * 0.05}s, transform 0.55s cubic-bezier(.22,1,.36,1) ${i * 0.05}s`,
                      }}
                    >
                      <WorkerCard worker={worker} />
                    </div>
                  ))}
                </div>

                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <FilterSidebar
          filters={filters}
          onChange={setFilters}
          onClose={() => setDrawerOpen(false)}
          isMobile={true}
        />
      )}
    </div>
  );
};

export default FindWorkers;
