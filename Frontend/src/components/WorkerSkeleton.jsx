import React from "react";

const Pulse = ({ className }) => (
  <div className={`bg-gray-200 rounded-xl animate-pulse ${className}`} />
);

const WorkerSkeleton = () => (
  <div className="min-h-screen bg-gray-50 font-serif pb-28 lg:pb-0">
    {/* Breadcrumb */}
    <div className="bg-white border-b border-gray-100 py-4 px-6">
      <Pulse className="h-4 w-32" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Left */}
        <div className="lg:w-[38%] flex flex-col gap-5">
          <Pulse className="w-full aspect-square rounded-3xl" />
          <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Pulse className="w-8 h-8 rounded-xl shrink-0" />
                <Pulse className="h-3.5 flex-1" />
              </div>
            ))}
          </div>
          <Pulse className="h-40 rounded-2xl" />
        </div>

        {/* Right */}
        <div className="flex-1 flex flex-col gap-5">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4">
            <Pulse className="h-8 w-2/3" />
            <Pulse className="h-4 w-1/3" />
            <div className="flex gap-2">
              {[...Array(5)].map((_, i) => <Pulse key={i} className="w-5 h-5 rounded" />)}
              <Pulse className="h-4 w-20 ml-2" />
            </div>
            <div className="flex gap-3 mt-2">
              <Pulse className="h-7 w-24 rounded-full" />
              <Pulse className="h-7 w-28 rounded-full" />
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-3">
            <Pulse className="h-5 w-24" />
            <Pulse className="h-3.5 w-full" />
            <Pulse className="h-3.5 w-5/6" />
            <Pulse className="h-3.5 w-4/6" />
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-3">
            <Pulse className="h-5 w-20" />
            <div className="flex flex-wrap gap-2">
              {[...Array(6)].map((_, i) => <Pulse key={i} className="h-7 w-20 rounded-full" />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default WorkerSkeleton;
