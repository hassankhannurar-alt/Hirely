import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

// ─── Skeleton Card ────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4 animate-pulse">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-gray-200 shrink-0" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-3.5 bg-gray-200 rounded w-2/3" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="w-4 h-4 bg-gray-200 rounded" />
      ))}
    </div>
    <div className="flex flex-col gap-2">
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-5/6" />
      <div className="h-3 bg-gray-200 rounded w-3/4" />
    </div>
    <div className="border-t border-gray-100 pt-4 flex flex-col gap-1.5">
      <div className="h-3 bg-gray-200 rounded w-1/3" />
      <div className="h-3 bg-gray-200 rounded w-1/2" />
    </div>
  </div>
);

// ─── Star Rating ──────────────────────────────────────────────────────────────
const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-200"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
      </svg>
    ))}
  </div>
);

// ─── Avatar ───────────────────────────────────────────────────────────────────
const avatarColors = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-rose-500",
  "bg-amber-500",
  "bg-cyan-500",
];

const Avatar = ({ name, profileImage, index }) => {
  const letter = name?.charAt(0)?.toUpperCase() || "?";
  const color = avatarColors[index % avatarColors.length];

  if (profileImage) {
    return (
      <img
        src={profileImage}
        alt={name}
        className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm shrink-0"
      />
    );
  }

  return (
    <div
      className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-white font-bold text-lg font-sans shrink-0 ring-2 ring-white shadow-sm`}
    >
      {letter}
    </div>
  );
};

// ─── Testimonial Card ─────────────────────────────────────────────────────────
const TestimonialCard = ({ review, visible, index }) => (
  <div
    className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-gray-200 transition-all duration-500 p-6 flex flex-col gap-4 relative overflow-hidden cursor-default"
    style={{
      opacity: visible ? 1 : 0,
      transform: visible
        ? "translateY(0) scale(1)"
        : "translateY(40px) scale(0.97)",
      transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${index * 0.1}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${index * 0.1}s`,
    }}
  >
    {/* Decorative top-right circle */}
    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gray-50 group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

    {/* Animated bottom accent line */}
    <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#0b1628] to-slate-400 rounded-full transition-all duration-500 pointer-events-none" />

    {/* Top row: avatar + stars */}
    <div className="flex items-start justify-between gap-3 relative">
      <Avatar
        name={review.worker?.name}
        profileImage={review.worker?.profileImage}
        index={index}
      />
      <StarRating rating={review.rating} />
    </div>

    {/* Quote mark */}
    <svg
      className="w-7 h-7 text-gray-100 group-hover:text-gray-200 transition-colors duration-300 -mb-2"
      fill="currentColor"
      viewBox="0 0 32 32"
    >
      <path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4V8zm14 0c-4.4 0-8 3.6-8 8v8h8v-8h-4c0-2.2 1.8-4 4-4V8z" />
    </svg>

    {/* Comment */}
    <p className="text-gray-600 font-sans text-sm leading-relaxed relative line-clamp-4">
      {review.comment}
    </p>

    {/* Divider */}
    <div className="border-t border-gray-100 pt-4 mt-auto flex flex-col gap-0.5 relative">
      <span className="text-xs font-sans text-gray-400 uppercase tracking-wider">
        Service provided by
      </span>
      <span className="text-sm font-bold text-gray-900 font-serif">
        {review.worker?.name || "—"}
      </span>
      <span className="text-xs font-sans text-[#0b1628]/70 font-medium">
        {review.worker?.profession || "Professional"}
      </span>
      <div className="mt-2 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-[#0b1628]/30" />
        <span className="text-xs font-sans text-gray-500">
          Reviewed by{" "}
          <span className="font-semibold text-gray-700">
            {review.client?.name || "Anonymous"}
          </span>
        </span>
      </div>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [visible, setVisible] = useState(false);
  const [headingVisible, setHeadingVisible] = useState(false);

  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  // Scroll-triggered visibility
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 },
    );
    const headingObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeadingVisible(true);
      },
      { threshold: 0.3 },
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    if (headingRef.current) headingObs.observe(headingRef.current);
    return () => {
      obs.disconnect();
      headingObs.disconnect();
    };
  }, []);

  // Fetch reviews
  useEffect(() => {
    axios
      .get("http://localhost:7000/review/latest")
      .then(({ data }) => setReviews(data.reviews || []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 px-6 font-serif overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Section Header ── */}
        <div
          ref={headingRef}
          className="text-center mb-12"
          style={{
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1)",
          }}
        >
          <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 text-xs font-sans font-semibold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase border border-yellow-100">
            Client Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 text-sm font-sans max-w-md mx-auto leading-relaxed">
            Real experiences from customers who hired trusted professionals
            through Hirely.
          </p>
        </div>

        {/* ── Cards Grid ── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error || reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="bg-gray-50 rounded-full p-6">
              <svg
                className="w-10 h-10 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 10h.01M12 10h.01M16 10h.01M21 16c0 1.1-.9 2-2 2H5l-4 4V6a2 2 0 012-2h14a2 2 0 012 2v10z"
                />
              </svg>
            </div>
            <p className="text-gray-500 font-sans text-sm">
              No testimonials available.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <TestimonialCard
                key={review._id}
                review={review}
                visible={visible}
                index={i}
              />
            ))}
          </div>
        )}

        {/* ── View All Button ── */}
        {!loading && !error && reviews.length > 0 && (
          <div
            className="text-center mt-12"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition:
                "opacity 0.8s cubic-bezier(.22,1,.36,1) 0.6s, transform 0.8s cubic-bezier(.22,1,.36,1) 0.6s",
            }}
          >
            <a
              href="/reviews"
              className="inline-block bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
            >
              View All Reviews →
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
