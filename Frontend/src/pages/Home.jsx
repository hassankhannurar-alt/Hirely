import React, { useState, useEffect } from "react";
import Hero from "../components/Hero.jsx"; // Agar dono ek hi folder me hain
import HowHirelyWorks from "../components/HowHirelyWorks.jsx";

const Home = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Shared Entry Animation Helper Function
  const slide = (delay, x = 0, y = 0) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translate(0,0)" : `translate(${x}px,${y}px)`,
    transition: `opacity 0.8s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.8s cubic-bezier(.22,1,.36,1) ${delay}s`,
  });

  return (
    <div className="min-h-screen bg-pink-50 font-serif">
      {/* 1. Hero Section */}
      <Hero mounted={mounted} slide={slide} />

      {/* Global CSS Style for floating keyframe animations */}
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
      `}</style>

      {/* 2. How Hirely Works Section */}
      <HowHirelyWorks mounted={mounted} slide={slide} />
    </div>
  );
};

export default Home;
