import React, { useState, useEffect } from "react";
import Hero from "../components/Hero.jsx";
import HowHirelyWorks from "../components/HowHirelyWorks.jsx";
import FeaturedWorkers from "../components/FeaturedWorkers.jsx";
import PopularServices from "../components/PopularServices";
import WhyChooseHirely from "../components/WhyChooseHirely";
import Testimonials from "../components/Testimonials";
import CallToAction from "../components/CallToAction";

// in Home.jsx JSX:
<PopularServices />;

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
    <div className="min-h-screen bg-slate-50 font-serif">
      {/* 1. Hero Section */}
      <Hero mounted={mounted} slide={slide} />
      {/* Global CSS Style for floating keyframe animations */}
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }

        @keyframes drift {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-8px) scale(1.01); }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: 0.9; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.03); }
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <PopularServices />
      {/* 2. How Hirely Works Section */}
      <HowHirelyWorks mounted={mounted} slide={slide} />
      {/* 3. Featured Workers Section */}
      <FeaturedWorkers />
      <WhyChooseHirely />
      <Testimonials />
      <CallToAction />
    </div>
  );
};

export default Home;
