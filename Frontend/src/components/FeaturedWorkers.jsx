import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import WorkerCard from "./WorkerCard";
import { getFeaturedWorkers } from "../services/workerApi";

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden animate-pulse">
    <div className="w-full h-52 bg-gray-200" />
    <div className="p-5 flex flex-col gap-3">
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/2" />
      <div className="flex gap-2">
        <div className="h-5 bg-gray-200 rounded-full w-16" />
        <div className="h-5 bg-gray-200 rounded-full w-20" />
      </div>
      <div className="h-3 bg-gray-200 rounded w-2/3" />
      <div className="h-3 bg-gray-200 rounded w-1/3" />
      <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
        <div className="h-6 bg-gray-200 rounded w-20" />
        <div className="h-9 bg-gray-200 rounded-xl w-24" />
      </div>
    </div>
  </div>
);

const EmptyState = () => (
  <div className="col-span-full flex flex-col items-center justify-center py-24 gap-4">
    <div className="bg-slate-100 rounded-full p-6">
      <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 0 0-4-4h-1M9 20H4v-2a4 4 0 0 1 4-4h1m4-4a4 4 0 1 0-4-4 4 4 0 0 0 4 4z" />
      </svg>
    </div>
    <h3 className="text-lg font-bold text-gray-800 font-serif">No Featured Workers Available</h3>
    <p className="text-sm text-gray-500 font-sans text-center max-w-xs leading-relaxed">
      No featured professionals are available at the moment. Please check back soon.
    </p>
  </div>
);

const ErrorState = ({ onRetry }) => (
  <div className="col-span-full flex flex-col items-center justify-center py-24 gap-4">
    <div className="bg-red-50 rounded-full p-6">
      <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      </svg>
    </div>
    <h3 className="text-lg font-bold text-gray-800 font-serif">Failed to Load Workers</h3>
    <p className="text-sm text-gray-500 font-sans text-center max-w-xs leading-relaxed">
      Something went wrong while fetching featured workers.
    </p>
    <button
      onClick={onRetry}
      className="bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white text-sm font-sans font-semibold px-5 py-2.5 rounded-xl transition-all duration-200"
    >
      Try Again
    </button>
  </div>
);

const FeaturedWorkers = () => {
  const [workers, setWorkers]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(false);
  const [visible, setVisible]   = useState(false);
  const sectionRef              = useRef(null);

  // Fade-in on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const fetchWorkers = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await getFeaturedWorkers();
      setWorkers((data.workers || []).slice(0, 4));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWorkers(); }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-gray-50 py-20 px-6 font-serif"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#0b1628]/10 text-[#0b1628] text-xs font-sans font-semibold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            Featured Professionals
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Featured Workers
          </h2>
          <p className="text-gray-500 text-sm font-sans max-w-md mx-auto leading-relaxed">
            Find highly rated and trusted professionals ready to help you.
          </p>
        </div>

        {/* Grid — 1 col mobile, 2 tablet, 3 laptop, 4 desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : error ? (
            <ErrorState onRetry={fetchWorkers} />
          ) : workers.length === 0 ? (
            <EmptyState />
          ) : (
            workers.map((worker, i) => (
              <div
                key={worker._id}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
                }}
              >
                <WorkerCard worker={worker} />
              </div>
            ))
          )}
        </div>

        {/* View All Button */}
        {!loading && !error && workers.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/find-workers"
              className="inline-block bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
            >
              View All Workers →
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default FeaturedWorkers;
