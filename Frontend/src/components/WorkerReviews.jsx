import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { MessageSquare } from "lucide-react";

const COLORS = ["bg-blue-500","bg-emerald-500","bg-violet-500","bg-rose-500","bg-amber-500","bg-cyan-500"];

const StarRow = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => {
      if (rating >= i + 1)   return <FaStar         key={i} className="w-3.5 h-3.5 text-yellow-400" />;
      if (rating >= i + 0.5) return <FaStarHalfAlt  key={i} className="w-3.5 h-3.5 text-yellow-400" />;
      return                        <FaRegStar       key={i} className="w-3.5 h-3.5 text-gray-200" />;
    })}
  </div>
);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" });

const WorkerReviews = ({ reviews, visible }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-lg font-bold text-gray-900 font-serif flex items-center gap-2">
        <span className="w-1 h-5 bg-[#0b1628] rounded-full inline-block" />
        Customer Reviews
        {reviews.length > 0 && (
          <span className="bg-[#0b1628] text-white text-[10px] font-sans font-bold px-2 py-0.5 rounded-full ml-1">
            {reviews.length}
          </span>
        )}
      </h2>
    </div>

    {reviews.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-12 gap-3">
        <div className="bg-gray-50 rounded-full p-6 border border-gray-100">
          <MessageSquare className="w-10 h-10 text-gray-300" />
        </div>
        <p className="text-sm font-semibold text-gray-600 font-serif">No reviews yet.</p>
        <p className="text-xs text-gray-400 font-sans">Be the first to review this professional.</p>
      </div>
    ) : (
      <div className="flex flex-col gap-4">
        {reviews.slice(0, 3).map((review, i) => {
          const clientName = review.client?.name || review.clientId?.name || "Anonymous";
          const initial    = clientName.charAt(0).toUpperCase();
          const color      = COLORS[i % COLORS.length];

          return (
            <div
              key={review._id || i}
              className="bg-gray-50 rounded-2xl border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
              style={{
                opacity:    visible ? 1 : 0,
                transform:  visible ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.5s cubic-bezier(.22,1,.36,1) ${i * 0.1}s, transform 0.5s cubic-bezier(.22,1,.36,1) ${i * 0.1}s`,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white font-bold text-sm font-sans shrink-0`}>
                    {initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 font-serif">{clientName}</p>
                    <p className="text-[11px] text-gray-400 font-sans mt-0.5">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <StarRow rating={review.rating} />
                  <span className="text-xs font-bold text-gray-700 font-sans">{review.rating?.toFixed(1)}</span>
                </div>
              </div>
              {review.comment && (
                <p className="text-sm text-gray-600 font-sans leading-relaxed border-t border-gray-200 pt-3">
                  "{review.comment}"
                </p>
              )}
            </div>
          );
        })}
      </div>
    )}
  </div>
);

export default WorkerReviews;
