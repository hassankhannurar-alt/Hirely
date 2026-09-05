import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const checks = [
  "Professional Profiles",
  "Fast Booking",
  "Transparent Pricing",
  "Trusted Reviews",
];

const CallToAction = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate   = useNavigate();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="bg-gray-50 py-20 px-6 font-serif overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* ── Outer Card ── */}
        <div
          ref={sectionRef}
          className="relative bg-[#0b1628] rounded-3xl shadow-2xl overflow-hidden"
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.98)",
            transition: "opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1)",
          }}
        >

          {/* ── Background Decorations ── */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-40 rounded-full bg-slate-700/30 blur-3xl pointer-events-none" />

          {/* ── Inner Grid ── */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center px-8 py-14 sm:px-12 sm:py-16">

            {/* ── LEFT ── */}
            <div
              className="flex flex-col gap-6"
              style={{
                opacity:    visible ? 1 : 0,
                transform:  visible ? "translateX(0)" : "translateX(-30px)",
                transition: "opacity 0.8s cubic-bezier(.22,1,.36,1) 0.15s, transform 0.8s cubic-bezier(.22,1,.36,1) 0.15s",
              }}
            >
              {/* Badge */}
              <span className="inline-flex items-center gap-1.5 self-start bg-white/10 text-white/80 text-xs font-sans font-semibold px-4 py-1.5 rounded-full tracking-widest uppercase border border-white/10">
                🚀 Get Started Today
              </span>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Need a Trusted{" "}
                <span className="text-slate-300">Professional?</span>
              </h2>

              {/* Subtitle */}
              <p className="text-slate-400 font-sans text-sm leading-relaxed max-w-md">
                Hire verified plumbers, electricians, cleaners, carpenters, AC
                technicians, mechanics, gardeners and other skilled workers in
                just a few clicks.
              </p>

              {/* Checklist */}
              <ul className="flex flex-col gap-2.5">
                {checks.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5"
                    style={{
                      opacity:    visible ? 1 : 0,
                      transform:  visible ? "translateX(0)" : "translateX(-20px)",
                      transition: `opacity 0.6s cubic-bezier(.22,1,.36,1) ${0.3 + i * 0.08}s, transform 0.6s cubic-bezier(.22,1,.36,1) ${0.3 + i * 0.08}s`,
                    }}
                  >
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 shrink-0">
                      <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-slate-300 font-sans text-sm font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── RIGHT ── */}
            <div
              className="flex flex-col gap-4 lg:items-end"
              style={{
                opacity:    visible ? 1 : 0,
                transform:  visible ? "translateX(0)" : "translateX(30px)",
                transition: "opacity 0.8s cubic-bezier(.22,1,.36,1) 0.25s, transform 0.8s cubic-bezier(.22,1,.36,1) 0.25s",
              }}
            >
              {/* Primary Button */}
              <button
                onClick={() => navigate("/find-workers")}
                className="group w-full lg:w-72 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 active:scale-95 text-[#0b1628] font-sans font-bold text-sm px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <svg className="w-4 h-4 text-[#0b1628] group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
                Find Workers
              </button>

              {/* Secondary Button */}
              <button
                onClick={() => navigate("/register")}
                className="group w-full lg:w-72 flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 active:scale-95 text-white font-sans font-bold text-sm px-8 py-4 rounded-xl border border-white/25 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <svg className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
                </svg>
                Become a Worker
              </button>

              {/* Trust note */}
              <p
                className="text-slate-500 font-sans text-xs text-center lg:text-right mt-1"
                style={{
                  opacity:    visible ? 1 : 0,
                  transition: "opacity 0.8s cubic-bezier(.22,1,.36,1) 0.6s",
                }}
              >
                Join our growing community of skilled professionals
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
