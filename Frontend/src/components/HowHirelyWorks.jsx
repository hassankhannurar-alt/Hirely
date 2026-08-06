// import React from "react";

// const steps = [
//   {
//     num: 1,
//     bg: "bg-blue-500",
//     icon: (
//       <svg
//         className="w-7 h-7 text-white"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//         strokeWidth={2}
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.15 10.15z"
//         />
//       </svg>
//     ),
//     title: "Search & Compare",
//     desc: "Browse through our verified workers, compare ratings, and view portfolios to find the perfect match.",
//   },
//   {
//     num: 2,
//     bg: "bg-green-500",
//     icon: (
//       <svg
//         className="w-7 h-7 text-white"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//         strokeWidth={2}
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9l2 2 4-4"
//         />
//       </svg>
//     ),
//     title: "Book & Schedule",
//     desc: "Select your preferred worker, book their services, and schedule a time that works for you.",
//   },
//   {
//     num: 3,
//     bg: "bg-purple-500",
//     icon: (
//       <svg
//         className="w-7 h-7 text-white"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//         strokeWidth={2}
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z"
//         />
//       </svg>
//     ),
//     title: "Get It Done",
//     desc: "Your worker arrives on time, completes the job professionally, and you pay securely through our platform.",
//   },
// ];

// const HowHirelyWorks = ({ mounted, slide }) => {
//   return (
//     <section className="bg-white py-20 px-6">
//       <div className="max-w-5xl mx-auto">
//         {/* Heading */}
//         <div style={slide(0.1, 0, 30)}>
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-3">
//             How Hirely Works
//           </h2>
//           <p className="text-gray-500 text-center text-sm font-sans max-w-md mx-auto leading-relaxed">
//             Get your job done in three simple steps. Finding skilled workers has
//             never been easier.
//           </p>
//         </div>

//         {/* Steps Grid */}
//         <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-10">
//           {steps.map((step, i) => (
//             <div
//               key={i}
//               className="flex flex-col items-center text-center gap-4 group"
//               style={{
//                 opacity: mounted ? 1 : 0,
//                 transform: mounted ? "translateY(0)" : "translateY(40px)",
//                 transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${0.2 + i * 0.15}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${0.2 + i * 0.15}s`,
//               }}
//             >
//               <div className="relative">
//                 <div
//                   className={`${step.bg} w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}
//                 >
//                   {step.icon}
//                 </div>
//                 <span className="absolute -bottom-2 -right-2 w-6 h-6 bg-gray-900 text-white text-xs font-bold font-sans rounded-full flex items-center justify-center">
//                   {step.num}
//                 </span>
//               </div>
//               <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
//               <p className="text-sm text-gray-500 font-sans leading-relaxed max-w-xs">
//                 {step.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowHirelyWorks;

import React, { useEffect, useRef, useState } from "react";

// Premium High-Performance Scroll Observer Hook
const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};

const steps = [
  {
    num: "01",
    themeClass:
      "text-blue-600 bg-blue-50/60 border-blue-100 group-hover:border-blue-400 group-hover:bg-blue-50 group-hover:ring-blue-100/70",
    shadowGlow: "group-hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)]",
    icon: (
      <svg
        className="w-7 h-7 transform group-hover:rotate-12 transition-transform duration-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.15 10.15z"
        />
      </svg>
    ),
    title: "Search & Compare",
    desc: "Browse through our verified workers, compare ratings, and view portfolios to find the perfect match.",
  },
  {
    num: "02",
    themeClass:
      "text-emerald-600 bg-emerald-50/60 border-emerald-100 group-hover:border-emerald-400 group-hover:bg-emerald-50 group-hover:ring-emerald-100/70",
    shadowGlow: "group-hover:shadow-[0_20px_40px_rgba(16,185,129,0.15)]",
    icon: (
      <svg
        className="w-7 h-7 transform group-hover:-translate-y-1 transition-transform duration-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
    title: "Book & Schedule",
    desc: "Select your preferred worker, book their services, and schedule a time that works for you.",
  },
  {
    num: "03",
    themeClass:
      "text-purple-600 bg-purple-50/60 border-purple-100 group-hover:border-purple-400 group-hover:bg-purple-50 group-hover:ring-purple-100/70",
    shadowGlow: "group-hover:shadow-[0_20px_40px_rgba(147,51,234,0.15)]",
    icon: (
      <svg
        className="w-7 h-7 transform group-hover:scale-110 transition-transform duration-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z"
        />
      </svg>
    ),
    title: "Get It Done",
    desc: "Your worker arrives on time, completes the job professionally, and you pay securely .",
  },
];

const HowHirelyWorks = () => {
  const [sectionRef, isVisible] = useInView(0.1);

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-white via-slate-50 to-white py-28 px-6 relative overflow-hidden font-serif"
    >
      {/* Injecting CSS Keyframes directly for moving background lines */}
      <style>{`
        @keyframes dashmove {
          to { stroke-dashoffset: -20; }
        }
        .animated-flow-line {
          stroke-dasharray: 8, 6;
          animation: dashmove 1.2s linear infinite;
        }
      `}</style>

      {/* Modern Background Blur Shapes */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#0b1628]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div
          className="text-center max-w-xl mx-auto mb-24 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
          }}
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#0b1628] uppercase bg-[#0b1628]/10 px-4 py-2 rounded-full border border-[#0b1628]/20 inline-block shadow-sm">
            Workflow Ecosystem
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-950 mt-5 tracking-tight leading-none">
            How Hirely Works
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#0b1628] to-slate-700 mx-auto mt-5 rounded-full" />
          <p className="text-gray-500 mt-4 text-base leading-relaxed">
            Get your job completed effortlessly with our seamless, transparent,
            and step-by-step local service marketplace.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 relative">
          {/* SVG Animated Flow Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] w-[76%] h-6 pointer-events-none z-0">
            <svg
              width="100%"
              height="100%"
              fill="none"
              className="overflow-visible"
            >
              <path
                d="M 0 10 Q 250 30 500 10 T 1000 10"
                stroke="#e2e8f0"
                strokeWidth="2.5"
                fill="none"
              />
              <path
                d="M 0 10 Q 250 30 500 10 T 1000 10"
                stroke="url(#accent-grad)"
                strokeWidth="2.5"
                className="animated-flow-line opacity-80"
                fill="none"
              />
              <defs>
                <linearGradient
                  id="accent-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#0b1628" />
                  <stop offset="50%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {steps.map((step, i) => (
            <div
              key={i}
              className={`flex flex-col items-center text-center group relative rounded-3xl bg-transparent p-6 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${step.shadowGlow} hover:-translate-y-3 hover:bg-white/80 hover:backdrop-blur-sm hover:border hover:border-gray-100/70`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                  ? "scale(1) translateY(0)"
                  : "scale(0.9) translateY(60px)",
                transition: `opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1) ${0.15 + i * 0.18}s, transform 0.8s cubic-bezier(0.25, 1, 0.5, 1) ${0.15 + i * 0.18}s, background-color 0.4s ease, border 0.4s ease, shadow 0.5s ease`,
              }}
            >
              {/* Massive Modern Step Watermark Counter */}
              <div className="absolute top-2 text-[5rem] font-black text-gray-100/50 select-none transition-all duration-500 group-hover:text-[#0b1628]/20 group-hover:scale-110 z-0 leading-none">
                {step.num}
              </div>

              {/* Icon Container with Adaptive Dual Rings */}
              <div className="relative z-10 mb-8 mt-4">
                <div
                  className={`w-24 h-24 rounded-2xl flex items-center justify-center border shadow-sm transition-all duration-500 ring-0 ring-offset-0 ${step.themeClass} group-hover:scale-110 group-hover:ring-[10px]`}
                >
                  {step.icon}
                </div>
              </div>

              {/* Title & Description with Micro-animations */}
              <h3 className="text-xl font-bold text-gray-950 tracking-tight transition-colors duration-300 group-hover:text-[#0b1628] z-10">
                {step.title}
              </h3>

              <p className="text-sm text-gray-500 mt-3.5 leading-relaxed max-w-xs px-1 z-10 transition-colors duration-300 group-hover:text-gray-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowHirelyWorks;
