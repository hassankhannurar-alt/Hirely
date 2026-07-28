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
  { img: h2, label: "Technicians " },
  { img: h3, label: "Carpentry" },
  { img: h4, label: "Gardening" },
  { img: h5, label: "Home Cleaning" },
  { img: h6, label: "Auto Repaire & Mechanics" },
  { img: h7, label: "Masons Labours Plumbers" },
  { img: h8, label: "Tutoring & Education" },
];

const stats = [
  { value: "1,250+", label: "Skilled Workers" },
  { value: "8,750+", label: "Jobs Completed" },
  { value: "98%", label: "Satisfaction Rate" },
];

const Hero = ({ mounted, slide }) => {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 800);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-pink-50 px-6 py-16 sm:py-24">
      {/* Glow blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-96 h-96 bg-pink-200 opacity-50 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div
        className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-rose-200 opacity-40 rounded-full blur-3xl animate-pulse pointer-events-none"
        style={{ animationDelay: "1.2s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-pink-100 opacity-60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side Content */}
        <div className="flex flex-col gap-6">
          <div style={slide(0.1, -30, 0)}>
            <span className="inline-flex items-center gap-2 bg-white border border-pink-200 text-pink-600 text-xs font-sans px-4 py-1.5 rounded-full w-fit shadow-sm">
              <svg
                className="w-3.5 h-3.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
              </svg>
              #1 Service Marketplace
            </span>
          </div>

          <div style={slide(0.2, -40, 0)}>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Find Skilled Workers
              <br />
              <span className="text-[#0b1628]">For Any Job</span>
            </h1>
          </div>

          <div style={slide(0.3, -30, 0)}>
            <p className="text-gray-500 text-base leading-relaxed max-w-md font-sans">
              Connect with trusted professionals in your area. From home
              services to tech support, find the perfect worker for your needs.
            </p>
          </div>

          <div style={slide(0.4, 0, 20)}>
            <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-w-lg hover:shadow-xl transition-shadow duration-300">
              <svg
                className="w-5 h-5 text-gray-400 ml-4 shrink-0"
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
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What service do you need?"
                className="flex-1 px-4 py-3.5 text-sm font-sans text-gray-700 focus:outline-none bg-transparent"
              />
              <button className="bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold px-6 py-3.5 transition-all duration-200">
                Search
              </button>
            </div>
          </div>

          <div style={slide(0.55, 0, 20)}>
            <div className="flex items-center gap-8 mt-2">
              {stats.map((s, i) => (
                <div key={i} style={slide(0.55 + i * 0.1, 0, 15)}>
                  <p className="text-xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-xs text-gray-500 font-sans">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side — Auto Slideshow */}
        <div
          className="relative"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted
              ? "translateX(0) scale(1)"
              : "translateX(60px) scale(0.97)",
            transition:
              "opacity 1s cubic-bezier(.22,1,.36,1) 0.2s, transform 1s cubic-bezier(.22,1,.36,1) 0.2s",
          }}
        >
          {/* Main Slide Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[460px]">
            <img
              key={current}
              src={slides[current].img}
              alt={slides[current].label}
              className="w-full h-full object-cover"
              style={{
                opacity: animating ? 0 : 1,
                transform: "scale(1)",
                transition: "opacity 0.8s ease",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            {/* Label badge on image */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-semibold text-gray-800 font-sans shadow-md">
              {slides[current].label}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-1.5 mt-4">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 h-2 bg-[#0b1628]"
                    : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          {/* Floating Badges */}
          <div
            className="absolute top-4 right-4 bg-white rounded-2xl shadow-xl px-4 py-2.5 flex items-center gap-3"
            style={{ animation: "floatY 5s ease-in-out infinite" }}
          >
            <div className="flex -space-x-2">
              {["bg-[#0b1628]", "bg-slate-600", "bg-slate-400"].map((c, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 ${c} rounded-full border-2 border-white`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-800 font-sans">
              500+ hired today
            </span>
          </div>

          <div
            className="absolute top-4 left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
            style={{
              animation: "floatY 5s ease-in-out infinite",
              animationDelay: "2.5s",
            }}
          >
            <div className="bg-green-100 text-green-600 rounded-full p-1.5">
              <svg
                className="w-5 h-5"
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
              <p className="text-sm font-semibold text-gray-800 font-sans">
                Verified Workers
              </p>
              <p className="text-xs text-gray-400 font-sans">
                Background checked
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
