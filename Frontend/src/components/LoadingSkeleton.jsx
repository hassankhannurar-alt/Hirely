import React from "react";

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%]" />
    <div className="p-5 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="h-4 bg-gray-200 rounded-lg w-2/3" />
        <div className="w-4 h-4 bg-gray-200 rounded-full shrink-0" />
      </div>
      <div className="h-3.5 bg-gray-200 rounded-lg w-1/2" />
      <div className="flex gap-1.5">
        <div className="h-5 bg-gray-100 border border-gray-200 rounded-full w-14" />
        <div className="h-5 bg-gray-100 border border-gray-200 rounded-full w-18" />
        <div className="h-5 bg-gray-100 border border-gray-200 rounded-full w-12" />
      </div>
      <div className="h-3 bg-gray-200 rounded-lg w-1/3" />
      <div className="flex gap-0.5 mt-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-3.5 h-3.5 bg-gray-200 rounded" />
        ))}
        <div className="h-3.5 bg-gray-200 rounded w-8 ml-2" />
      </div>
      <div className="border-t border-gray-100 pt-4 mt-1 flex flex-col gap-3">
        <div className="h-4 bg-gray-200 rounded-lg w-24" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-9 bg-gray-100 rounded-xl" />
          <div className="h-9 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  </div>
);

const LoadingSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default LoadingSkeleton;
