import React, { useState, useEffect } from "react";
import h1 from "../assets/h1.jpeg";
import h2 from "../assets/h2.jpeg";
import h3 from "../assets/h3.jpeg";
import h4 from "../assets/h4.jpeg";
import h5 from "../assets/h5.jpeg";
import h6 from "../assets/h6.jpeg";
import h7 from "../assets/h7.jpeg";
import h8 from "../assets/h8.jpeg";

const slides = [
  { img: h1, label: "Doctor & Healthcare" },
  { img: h2, label: "Technicians" },
  { img: h3, label: "Carpentry" },
  { img: h4, label: "Gardening" },
  { img: h5, label: "Home Cleaning" },
  { img: h6, label: "Auto Repair & Mechanics" },
  { img: h7, label: "Masons, Labours & Plumbers" },
  { img: h8, label: "Tutoring & Education" },
];

const stats = [
  {
    icon: (
      <svg
        className="w-5 h-5 text-emerald-600 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-4 4 4 0 000 4z"
        />
      </svg>
    ),
    title: "Skilled Professionals",
    label: "Trusted workers",
  },
  {
    icon: (
      <svg
        className="w-5 h-5 text-emerald-600 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2m-6 3h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2z"
        />
      </svg>
    ),
    title: "Easy Booking",
    label: "Simple process",
  },
  {
    icon: (
      <svg
        className="w-5 h-5 text-emerald-600 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Fast Response",
    label: "Quick confirmation",
  },
];

const Hero = ({ mounted, slide }) => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 700);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-50 px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4 lg:pt-6 pb-12 sm:pb-20 lg:pb-24">
      {/* Background Animated Glows */}
      <div className="absolute top-[-80px] left-[-80px] w-96 h-96 bg-[#0b1628]/10 opacity-70 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div
        className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-[#0b1628]/10 opacity-60 rounded-full blur-3xl animate-pulse pointer-events-none"
        style={{ animationDelay: "1.2s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0b1628]/10 opacity-60 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Rotating Ring Elements */}
      <div
        className="absolute top-6 left-10 w-24 h-24 rounded-full border border-[#0b1628]/10 hidden sm:block pointer-events-none"
        style={{ animation: "spinSlow 18s linear infinite" }}
      />
      <div
        className="absolute bottom-16 right-20 w-32 h-32 rounded-full border border-[#0b1628]/10 hidden sm:block pointer-events-none"
        style={{ animation: "spinSlow 24s linear infinite reverse" }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column Content */}
        <div className="flex flex-col gap-5 sm:gap-6">
          <div style={slide(0.1, -30, 0)}>
            <span
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md border border-[#0b1628]/15 text-[#0b1628] text-xs font-sans font-semibold px-4 py-1.5 rounded-full w-fit shadow-sm hover:scale-105 transition-transform duration-300 cursor-pointer"
              style={{ animation: "drift 5s ease-in-out infinite" }}
            >
              <svg
                className="w-3.5 h-3.5 text-amber-500 animate-spin"
                style={{ animationDuration: "3s" }}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
              </svg>
              #1 Service Marketplace
            </span>
          </div>

          <div style={slide(0.2, -40, 0)}>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
              Find Trusted Local Workers <br className="hidden sm:inline" />
              <span className="text-[#0b1628] bg-gradient-to-r from-[#0b1628] via-slate-800 to-[#0b1628] bg-clip-text">
                For Every Job
              </span>
            </h1>
          </div>

          <div style={slide(0.3, -30, 0)}>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-lg font-sans">
              Connect with verified, high-rated local professionals instantly.
              From home repairs to specialized services, get your job done
              right.
            </p>
          </div>

          {/* CTA Buttons */}
          <div style={slide(0.4, 0, 20)} className="flex flex-wrap gap-3">
            <a
              href="/find-workers"
              className="bg-[#0b1628] hover:bg-slate-800 active:scale-95 text-white font-sans font-semibold text-sm px-7 py-3.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Find Workers
            </a>
            <a
              href="/register"
              className="bg-white hover:bg-gray-50 active:scale-95 text-[#0b1628] font-sans font-semibold text-sm px-7 py-3.5 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Become a Worker
            </a>
          </div>

          {/* Stats Badges */}
          <div style={slide(0.55, 0, 20)}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-2 max-w-lg">
              {stats.map((s, i) => (
                <div
                  key={i}
                  style={slide(0.55 + i * 0.1, 0, 15)}
                  className="flex items-center gap-2.5 bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-2.5 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-2 rounded-lg bg-emerald-50">{s.icon}</div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 font-sans">
                      {s.title}
                    </p>
                    <p className="text-[11px] text-gray-500 font-sans">
                      {s.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Image Showcase */}
        <div
          className="relative mt-2 lg:mt-0"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted
              ? "translateX(0) scale(1)"
              : "translateX(60px) scale(0.97)",
            transition:
              "opacity 1s cubic-bezier(.22,1,.36,1) 0.2s, transform 1s cubic-bezier(.22,1,.36,1) 0.2s",
          }}
        >
          {/* Main Slide Card Container */}
          <div
            className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(11,22,40,0.2)] h-[380px] sm:h-[460px] ring-1 ring-slate-200/80 bg-slate-100 group"
            style={{ animation: "drift 6s ease-in-out infinite" }}
          >
            <img
              key={current}
              src={slides[current].img}
              alt={slides[current].label}
              className="w-full h-full object-cover select-none"
              style={{
                opacity: animating ? 0.2 : 1,
                transform: animating ? "scale(1.08)" : "scale(1)",
                transition: "opacity 0.7s ease-in-out, transform 1.1s ease-out",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

            {/* Slide Category Label */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-full px-5 py-2 text-xs sm:text-sm font-bold text-gray-900 font-sans shadow-lg border border-white/50 tracking-wide whitespace-nowrap transition-all duration-300 hover:scale-105">
              {slides[current].label}
            </div>

            {/* Auto progress bar overlay */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
              <div
                key={current}
                className="h-full bg-white/80 transition-all duration-[5000ms] ease-linear w-full origin-left animate-pulse"
              />
            </div>
          </div>

          {/* Slide Navigation Dots */}
          <div className="flex justify-center items-center gap-1.5 mt-4">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-7 h-2 bg-[#0b1628]"
                    : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          {/* Floating Badge (Top Right) */}
          <div
            className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 border border-slate-100/80 z-20 hover:scale-105 transition-transform duration-300 cursor-pointer"
            style={{
              animation:
                "floatY 5s ease-in-out infinite, glowPulse 4s ease-in-out infinite",
            }}
          >
            <div className="flex -space-x-2">
              {["bg-[#0b1628]", "bg-slate-600", "bg-slate-400"].map((c, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 sm:w-7 sm:h-7 ${c} rounded-full border-2 border-white shadow-xs`}
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-gray-800 font-sans tracking-tight">
              Trusted Workers
            </span>
          </div>

          {/* Floating Badge (Top Left) */}
          <div
            className="absolute top-4 left-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center gap-3 border border-slate-100/80 z-20 hover:scale-105 transition-transform duration-300 cursor-pointer"
            style={{
              animation:
                "floatY 5s ease-in-out infinite, glowPulse 4s ease-in-out infinite",
              animationDelay: "2.5s",
            }}
          >
            <div className="bg-emerald-100 text-emerald-600 rounded-full p-1.5 shrink-0 animate-pulse">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-gray-900 font-sans leading-tight">
                Verified Professionals
              </p>
              <p className="text-[11px] text-gray-500 font-sans">
                Identity Verified
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
