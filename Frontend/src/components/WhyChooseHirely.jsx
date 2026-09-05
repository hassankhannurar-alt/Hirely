import React, { useEffect, useRef, useState } from "react";
import { MdVerified, MdHeadsetMic, MdCreditCard } from "react-icons/md";
import { FaStar, FaClock, FaWallet } from "react-icons/fa";

const features = [
  {
    icon: MdVerified,
    title: "Professional Profiles",
    desc: "Workers create detailed profiles showcasing their skills and experience.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    hoverBg: "group-hover:bg-blue-600",
    hoverText: "group-hover:text-white",
    glow: "group-hover:shadow-blue-200",
  },
  {
    icon: FaStar,
    title: "Top Rated Professionals",
    desc: "Hire highly rated professionals based on customer reviews.",
    iconBg: "bg-yellow-50",
    iconColor: "text-yellow-500",
    hoverBg: "group-hover:bg-yellow-500",
    hoverText: "group-hover:text-white",
    glow: "group-hover:shadow-yellow-200",
  },
  {
    icon: FaClock,
    title: "Fast Booking",
    desc: "Book trusted workers within minutes.",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    hoverBg: "group-hover:bg-green-600",
    hoverText: "group-hover:text-white",
    glow: "group-hover:shadow-green-200",
  },
  {
    icon: MdCreditCard,
    title: "Transparent Pricing",
    desc: "Compare prices and choose the best worker for your budget.",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    hoverBg: "group-hover:bg-purple-600",
    hoverText: "group-hover:text-white",
    glow: "group-hover:shadow-purple-200",
  },
  {
    icon: MdHeadsetMic,
    title: "Customer Support",
    desc: "Our support team is available to help you with any questions.",
    iconBg: "bg-pink-50",
    iconColor: "text-pink-600",
    hoverBg: "group-hover:bg-pink-600",
    hoverText: "group-hover:text-white",
    glow: "group-hover:shadow-pink-200",
  },
  {
    icon: FaWallet,
    title: "Affordable Pricing",
    desc: "Compare prices and choose the best worker for your budget.",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    hoverBg: "group-hover:bg-orange-500",
    hoverText: "group-hover:text-white",
    glow: "group-hover:shadow-orange-200",
  },
];

const FeatureCard = ({ feature, visible, index }) => {
  const Icon = feature.icon;
  return (
    <div
      className={`group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl ${feature.glow} hover:-translate-y-2 hover:border-gray-200 transition-all duration-500 p-7 flex flex-col gap-4 overflow-hidden cursor-default`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.97)",
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${index * 0.1}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${index * 0.1}s`,
      }}
    >
      {/* Animated background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Top-right decorative circle */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gray-50 group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

      {/* Icon */}
      <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 ${feature.iconBg} ${feature.hoverBg}`}>
        <Icon className={`w-6 h-6 transition-all duration-300 group-hover:scale-125 group-hover:rotate-6 ${feature.iconColor} ${feature.hoverText}`} />
      </div>

      {/* Title */}
      <h3 className="relative text-base font-bold text-gray-900 font-serif group-hover:text-[#0b1628] transition-colors duration-200">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="relative text-sm text-gray-500 font-sans leading-relaxed group-hover:text-gray-600 transition-colors duration-200">
        {feature.desc}
      </p>

      {/* Animated bottom accent line */}
      <div className="relative h-0.5 w-0 group-hover:w-16 bg-gradient-to-r from-[#0b1628] to-slate-400 rounded-full transition-all duration-500 mt-auto" />
    </div>
  );
};

const WhyChooseHirely = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [headingVisible, setHeadingVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    const headingObs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeadingVisible(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    if (headingRef.current) headingObs.observe(headingRef.current);
    return () => { obs.disconnect(); headingObs.disconnect(); };
  }, []);

  return (
    <section ref={sectionRef} className="bg-gray-50 py-20 px-6 font-serif overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div
          ref={headingRef}
          className="text-center mb-12"
          style={{
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1)",
          }}
        >
          <span className="inline-block bg-[#0b1628]/10 text-[#0b1628] text-xs font-sans font-semibold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            Why Choose Hirely
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Why People Trust Hirely
          </h2>
          <p className="text-gray-500 text-sm font-sans max-w-md mx-auto leading-relaxed">
            We make hiring skilled professionals simple, secure, and reliable.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} visible={visible} index={i} />
          ))}
        </div>

      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes iconPulse {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.15); }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseHirely;
