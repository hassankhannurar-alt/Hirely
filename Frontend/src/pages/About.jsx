import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function About() {
  const canvasRef = useRef(null);

  const stats = [
    { value: "50K+", label: "Skilled Workers" },
    { value: "12K+", label: "Projects Done" },
    { value: "98%", label: "Satisfaction Rate" },
  ];

  const coreValues = [
    {
      title: "Trust & Safety",
      desc: "Every worker goes through background checks and profile verification to ensure complete peace of mind.",
      icon: (
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Empowering Local Talents",
      desc: "We bridge the gap between talented service providers and clients, creating reliable earning opportunities.",
      icon: (
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: "Seamless Booking",
      desc: "Find, connect, and book skilled professionals in just a few clicks with our optimized search platform.",
      icon: (
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2m-6 3h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
  ];

  // Faster and More Intense Water Ripple Effect Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let ripples = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse tracker with higher density generation
    const handleMouseMove = (e) => {
      // Density barha di hai (kam skip karega, zyada ripples banenge)
      if (Math.random() > 0.45) return;

      ripples.push({
        x: e.clientX,
        y: e.clientY + window.scrollY,
        radius: 3,
        maxRadius: Math.random() * 80 + 60, // Thoda bada size
        opacity: 0.7, // Zyada visible
        speed: Math.random() * 2.5 + 2.5, // Tez failne ki speed
      });
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ripples.forEach((ripple, index) => {
        ripple.radius += ripple.speed;
        ripple.opacity -= 0.015; // Tez fade out taake screen clutter na ho

        if (ripple.opacity <= 0 || ripple.radius >= ripple.maxRadius) {
          ripples.splice(index, 1);
          return;
        }

        // Primary outer fast wave
        ctx.beginPath();
        ctx.arc(
          ripple.x,
          ripple.y - window.scrollY,
          ripple.radius,
          0,
          Math.PI * 2,
        );
        ctx.strokeStyle = `rgba(244, 63, 94, ${ripple.opacity})`;
        ctx.lineWidth = 2; // Thoda mota ring
        ctx.stroke();

        // Secondary inner sharp wave
        ctx.beginPath();
        ctx.arc(
          ripple.x,
          ripple.y - window.scrollY,
          ripple.radius * 0.5,
          0,
          Math.PI * 2,
        );
        ctx.strokeStyle = `rgba(251, 113, 133, ${ripple.opacity * 0.6})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-50 via-white to-white font-serif antialiased text-slate-900 relative overflow-hidden pt-12 pb-28 md:pt-20">
      {/* Interactive Ripples Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      />

      {/* Decorative Static Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-gradient-to-br from-[#0b1628]/10 to-slate-500/10 blur-3xl pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[20%] left-[-10%] w-[40vw] h-[40vw] max-w-[400px] rounded-full bg-gradient-to-tr from-[#0b1628]/10 to-slate-600/10 blur-3xl pointer-events-none animate-pulse duration-[10000ms]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0b1628] bg-[#0b1628]/10 border border-[#0b1628]/20 shadow-sm mb-4">
            ✨ Connecting Skills to Needs
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-[#0b1628] via-slate-700 to-slate-600 bg-clip-text text-transparent">
              Hirely
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Hirely is a premium full-stack marketplace dedicated to empowering
            local skilled workers and serving clients with trusted, top-tier
            professionals. We build seamless digital experiences to simplify
            service bookings.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 bg-white/60 backdrop-blur-md rounded-3xl shadow-[0_0_0_1px_rgba(255,255,255,0.6),0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 p-8 md:p-10 gap-8 mb-16 md:mb-24 text-center">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col gap-1 sm:border-r last:border-none border-slate-200/60 last:pr-0 cursor-default hover:scale-105 transition-transform duration-300"
            >
              <span className="text-4xl md:text-5xl font-black bg-gradient-to-r from-[#0b1628] to-slate-700 bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mission and Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16 md:mb-24">
          <div className="space-y-4 pr-0 md:pr-4">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Our Vision & Core Mission
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We believe that finding a reliable technician, developer, or
              worker shouldn’t require endless phone calls or guesswork. Our
              mission is to standardize local service hiring by providing
              structured transparency, reliable ratings, and trusted community
              profiles.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              For everyday professionals, Hirely acts as an independent business
              pipeline—allowing contractors to establish an authentic identity,
              reach direct clients, and control their professional progress
              safely.
            </p>
          </div>

          <div className="relative">
            <div className="w-full h-64 md:h-80 rounded-3xl bg-gradient-to-br from-[#0b1628] via-slate-700 to-slate-600 p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="text-white">
                <h3 className="text-xl font-bold mb-1">
                  Ready to explore possibilities?
                </h3>
                <p className="text-white/80 text-xs leading-relaxed mb-4">
                  Join our expanding professional network today as a client or
                  skilled service worker.
                </p>
                <div className="flex gap-3">
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-white text-slate-900 text-xs font-bold rounded-xl shadow-sm hover:opacity-95 hover:-translate-y-0.5 transition-all inline-block no-underline"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/worker"
                    className="px-4 py-2 bg-transparent text-white border border-white/40 text-xs font-bold rounded-xl hover:bg-white/10 hover:-translate-y-0.5 transition-all inline-block no-underline"
                  >
                    Find Workers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="border-t border-slate-200/60 pt-16">
          <h2 className="text-2xl font-bold text-center text-slate-900 tracking-tight mb-12">
            Why Choose Hirely?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => (
              <div
                key={idx}
                className="bg-white/40 backdrop-blur-sm rounded-2xl border border-white/60 p-6 shadow-sm flex flex-col gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0b1628]/10 border border-[#0b1628]/20 flex items-center justify-center text-[#0b1628] shadow-sm">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    {value.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave bottom layer */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] pointer-events-none">
        <svg
          className="relative block w-[200%] h-[60px] md:h-[80px]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,32C150,96,300,96,450,64C600,32,750,32,900,64C1050,96,1200,96,1350,64C1500,32,1650,32,1800,64L1800,120L0,120Z"
            fill="rgba(11, 22, 40, 0.14)"
          />
        </svg>
      </div>
    </div>
  );
}
