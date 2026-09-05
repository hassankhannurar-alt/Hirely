import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const useInView = (threshold = 0.1) => {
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

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const [ref, visible] = useInView();
  const transforms = {
    up: "translateY(25px)",
    down: "translateY(-25px)",
    left: "translateX(-25px)",
    right: "translateX(25px)",
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0)" : transforms[direction],
        transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const Footer = () => {
  const phone = "923321127951";
  const email = "itzhassankhan335@gmail.com";
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const ripples = [];

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Emit clean high-definition ripples
      if (Math.random() > 0.25) {
        ripples.push({
          x,
          y,
          radius: 2,
          maxRadius: Math.random() * 100 + 60,
          opacity: 0.7,
          speed: Math.random() * 1.6 + 1.2,
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);
    canvas.parentElement.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.opacity = 1 - r.radius / r.maxRadius;

        if (r.opacity <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        // Clean professional crisp white crystal ripple over the vibrant hot pink base
        ctx.strokeStyle = `rgba(255, 255, 255, ${r.opacity * 0.4})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (canvas && canvas.parentElement) {
        canvas.parentElement.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (
    /* Exactly matching the ultra-premium hot pink dynamic flow from your screen layout */
    <footer className="bg-gradient-to-tr from-[#0b1628] via-slate-700 to-[#1e3a5f] text-white pt-16 pb-8 font-sans overflow-hidden relative border-t border-white/20">
      {/* Dynamic Water Ripple Interface */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Atmospheric High-Contrast Lighting Overlay */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none z-0" />
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Interface Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-white/20">
          {/* Brand Presentation Column */}
          <FadeIn
            direction="left"
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="w-fit transition-transform duration-300 hover:scale-105">
              {/* White patch perfectly removed - blending crystal sharp text elements */}
              <img
                src={logo}
                alt="Hirely"
                className="h-14 w-auto object-contain brightness-0 invert drop-shadow-[0_4px_10px_rgba(0,0,0,0.15)]"
              />
            </div>
            <p className="text-[14.5px] text-white/90 leading-relaxed max-w-sm font-medium">
              Hirely connects skilled professionals with clients who need them —
              fast, transparent, and reliable. Built for local communities,
              designed for scale.
            </p>
            <p className="text-[11px] text-white/70 font-semibold uppercase tracking-widest">
              MERN Stack &bull; Final Year Project &bull; 2022–2026
            </p>

            {/* Industrial Social Blocks */}
            <div className="flex items-center gap-3 mt-1">
              {[
                {
                  href: "https://facebook.com",
                  label: "Facebook",
                  svg: (
                    <path d="M22 12a10 10 0 1 0-11.563 9.878v-6.988h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988A10.003 10.003 0 0 0 22 12z" />
                  ),
                },
                {
                  href: "https://twitter.com",
                  label: "X",
                  svg: (
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  ),
                },
                {
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                  svg: (
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  ),
                },
                {
                  href: `https://wa.me/${phone}`,
                  label: "WhatsApp",
                  svg: (
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                  ),
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#0b1628] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)]"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {item.svg}
                  </svg>
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Clean White Links Matrix */}
          <FadeIn
            direction="right"
            delay={0.12}
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            {/* Services Segment */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-5 tracking-widest uppercase border-b border-white/30 pb-2 w-fit">
                Services
              </h4>
              <ul className="space-y-3.5 text-[14.5px]">
                {[
                  { label: "Find Workers", path: "/find-workers" },
                  { label: "Plumbing", path: "/find-workers?skills=plumbing" },
                  { label: "Electrical", path: "/find-workers?skills=electrical" },
                  { label: "Cleaning", path: "/find-workers?skills=cleaning" },
                  { label: "Carpentry", path: "/find-workers?skills=carpentry" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.path}
                      className="text-white/80 hover:text-white hover:font-semibold hover:translate-x-1 inline-block transition-all duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Segment */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-5 tracking-widest uppercase border-b border-white/30 pb-2 w-fit">
                Company
              </h4>
              <ul className="space-y-3.5 text-[14.5px]">
                {[
                  { label: "About Hirely", path: "/about" },
                  { label: "Find Workers", path: "/find-workers" },
                  { label: "Join as Worker", path: "/register" },
                  { label: "Contact Us", path: "/contact" },
                  { label: "Privacy Policy", path: "#" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.path}
                      className="text-white/80 hover:text-white hover:font-semibold hover:translate-x-1 inline-block transition-all duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Corporate Contacts */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-5 tracking-widest uppercase border-b border-white/30 pb-2 w-fit">
                Contact
              </h4>
              <ul className="space-y-4 text-[14.5px]">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-white shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a2 2 0 0 1-2.828 0L6.343 16.657a8 8 0 1 1 11.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
                    />
                  </svg>
                  <span className="text-white/90">Bannu, KPK, Pakistan</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-white shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498A1 1 0 0 1 21 18.72V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"
                    />
                  </svg>
                  <a
                    href={`tel:+${phone}`}
                    className="text-white/90 hover:text-white transition-colors duration-150 font-medium"
                  >
                    +92 332 1127951
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-white shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"
                    />
                  </svg>
                  <a
                    href={`mailto:${email}`}
                    className="text-white/90 hover:text-white transition-colors duration-150 break-all font-medium"
                  >
                    {email}
                  </a>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>

        {/* Co-Founder Section */}
        <FadeIn direction="up" delay={0.15}>
          <div className="py-10 border-b border-white/20">
            <h4 className="text-white font-bold text-[13px] mb-6 tracking-widest uppercase border-b border-white/20 pb-2 w-fit">
              Meet the Co-Founder
            </h4>
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <img
                  src="/profile.jpeg"
                  alt="Muhammad Hassan Khan"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30 shadow-lg"
                />
                <span className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-emerald-400 rounded-full border-2 border-[#0b1628] flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
              <div>
                <p className="text-white font-bold text-[15px] leading-tight">Muhammad Hassan Khan</p>
                <p className="text-white/60 text-[12px] font-medium mt-0.5">Co-Founder &amp; Lead Developer, Hirely</p>
                <p className="text-white/50 text-[11px] mt-1.5 max-w-xs leading-relaxed">
                  Passionate about connecting local talent with opportunity. Built Hirely to empower skilled workers and simplify service hiring across Pakistan.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Professional Meta Footprint */}
        <FadeIn direction="up" delay={0.2}>
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/80 font-medium tracking-wide">
            <span>
              &copy; {new Date().getFullYear()} Hirely. All rights reserved.
            </span>
            <span className="text-center md:text-left opacity-90">
              FYP &bull; University of Science and Technology Bannu &bull;
              Session 2022–2026
            </span>
            <span className="bg-white/20 border border-white/30 px-4 py-1.5 rounded-full text-white shadow-sm backdrop-blur-sm">
              Built by Muhammad Hassan Khan
            </span>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default Footer;
