import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaBroom, FaWrench, FaBolt, FaHammer, FaPaintRoller, FaSnowflake, FaChalkboardTeacher, FaCar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

const services = [
  {
    icon: FaBroom,
    name: "Home Cleaning",
    desc: "Professional deep cleaning for your home.",
    color: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    href: "/find-workers?skills=cleaning",
  },
  {
    icon: FaWrench,
    name: "Plumbing Services",
    desc: "Expert plumbers for leaks, pipes & more.",
    color: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
    href: "/find-workers?skills=plumbing",
  },
  {
    icon: FaBolt,
    name: "Electrical Services",
    desc: "Certified electricians for all wiring needs.",
    color: "bg-yellow-50 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white",
    href: "/find-workers?skills=electrical",
  },
  {
    icon: FaHammer,
    name: "Carpentry",
    desc: "Skilled carpenters for furniture & woodwork.",
    color: "bg-orange-50 text-orange-600 group-hover:bg-orange-500 group-hover:text-white",
    href: "/find-workers?skills=carpentry",
  },
  {
    icon: FaPaintRoller,
    name: "Painting Services",
    desc: "Interior & exterior painting done right.",
    color: "bg-pink-50 text-pink-600 group-hover:bg-pink-500 group-hover:text-white",
    href: "/find-workers?skills=painting",
  },
  {
    icon: FaSnowflake,
    name: "AC Repair & Installation",
    desc: "AC servicing, repair & fresh installations.",
    color: "bg-sky-50 text-sky-600 group-hover:bg-sky-500 group-hover:text-white",
    href: "/find-workers?skills=ac+repair",
  },
  {
    icon: FaChalkboardTeacher,
    name: "Home Tuition",
    desc: "Qualified tutors for all subjects & grades.",
    color: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
    href: "/find-workers?skills=tuition",
  },
  {
    icon: FaCar,
    name: "Auto Repair & Mechanics",
    desc: "Trusted mechanics for all vehicle repairs.",
    color: "bg-slate-100 text-slate-700 group-hover:bg-slate-700 group-hover:text-white",
    href: "/find-workers?skills=auto+repair",
  },
];

const ServiceCard = ({ service, visible, index }) => {
  const Icon = service.icon;
  return (
    <Link
      to={service.href}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col gap-4 cursor-pointer"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${index * 0.07}s, transform 0.6s ease ${index * 0.07}s, box-shadow 0.3s ease, translate 0.3s ease`,
      }}
    >
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${service.color}`}>
        <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1 flex-1">
        <h3 className="font-bold text-gray-900 text-base font-serif group-hover:text-[#0b1628] transition-colors duration-200">
          {service.name}
        </h3>
        <p className="text-sm text-gray-500 font-sans leading-relaxed">
          {service.desc}
        </p>
      </div>

      {/* Arrow */}
      <div className="flex items-center gap-1 text-[#0b1628] text-sm font-semibold font-sans group-hover:gap-2 transition-all duration-200">
        <span>Explore</span>
        <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </Link>
  );
};

const PopularServices = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 px-6 font-serif"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#0b1628]/10 text-[#0b1628] text-xs font-sans font-semibold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            Popular Categories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Popular Services
          </h2>
          <p className="text-gray-500 text-sm font-sans max-w-lg mx-auto leading-relaxed">
            Browse our most requested professional services and hire trusted experts for your needs.
          </p>
        </div>

        {/* Grid — 2 mobile, 3 tablet, 4 desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} visible={visible} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link
            to="/find-workers"
            className="inline-block bg-[#0b1628] hover:bg-slate-700 active:scale-95 text-white font-sans font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Browse All Services →
          </Link>
        </div>

      </div>
    </section>
  );
};

export default PopularServices;
