import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Bannu ke mukhtalif ilaqon ke sath updated testimonials array
const testimonials = [
  {
    name: "Ahmed Khan",
    city: "Mandan, Bannu",
    initials: "AK",
    review:
      "Hirely helped me find the perfect contractor for my renovation project within 24 hours.",
  },
  {
    name: "Ali Raza",
    city: "Bannu City",
    initials: "AR",
    review:
      "Excellent platform. Very professional workers and seamless payment tracking.",
  },
  {
    name: "Fatima Noor",
    city: "Nurar, Bannu",
    initials: "FN",
    review:
      "The electrician arrived on time and completed everything perfectly. Highly recommended!",
  },
  {
    name: "Usman Tariq",
    city: "Surani, Bannu",
    initials: "UT",
    review:
      "Very smooth experience from booking to completion. Will definitely use it again.",
  },
  {
    name: "Sara Ahmed",
    city: "Mamashkhel, Bannu",
    initials: "SA",
    review:
      "Highly recommended for local freelance talent. Great customer support team.",
  },
  {
    name: "Bilal Hassan",
    city: "Kala Kala Khel, Bannu",
    initials: "BH",
    review:
      "Affordable pricing with highly skilled professionals. Saved me a lot of time.",
  },
  {
    name: "Hina Malik",
    city: "Masti Khan, Bannu",
    initials: "HM",
    review:
      "I found a great interior designer within an hour. Excellent response rate.",
  },
  {
    name: "Danish Ali",
    city: "Kaki, Bannu",
    initials: "DA",
    review:
      "Fast service, secure process, and trustworthy workers. 5 stars from my side!",
  },
  {
    name: "Zain Khan",
    city: "Mirakhel, Bannu",
    initials: "ZK",
    review:
      "Amazing quality. I'll definitely use Hirely again for my upcoming software projects.",
  },
  {
    name: "Ayesha Imran",
    city: "Janikhel, Bannu",
    initials: "AI",
    review:
      "Everything was handled professionally. Finding vetted talent in Bannu is now so easy.",
  },
];

// Stagger child elements smoothly inside both sides after they finish sliding
const contentContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function Login({ onNavigate }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", msg: "" });

  const [currentReview, setCurrentReview] = useState(testimonials[0]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * testimonials.length);
    setCurrentReview(testimonials[randomIndex]);
  }, []);

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: "", msg: "" });
    try {
      const res = await fetch("http://localhost:7000/profile/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (res.ok) {
        if (remember) localStorage.setItem("hr_email", form.email);
        setAlert({
          type: "success",
          msg: data.message || "Welcome back! You're now signed in.",
        });
      } else {
        setAlert({
          type: "error",
          msg: data.message || "Invalid email or password. Please try again.",
        });
      }
    } catch {
      setAlert({
        type: "error",
        msg: "Unable to connect to server. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    /* font-serif class attached here wraps all child typography automatically */
    <div className="relative min-h-[calc(100vh-64px)] w-full bg-gradient-to-tr from-rose-100 via-pink-50 to-white font-serif antialiased flex items-center justify-center text-slate-900 overflow-hidden py-6 md:py-12">
      {/* BACKGROUND ANIMATED BLOBS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-gradient-to-br from-pink-400/20 to-rose-300/30 blur-3xl animate-pulse duration-4000 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-gradient-to-tr from-fuchsia-400/20 to-pink-300/20 blur-3xl animate-pulse duration-3000 delay-1000 pointer-events-none" />

      {/* Main Container Card */}
      <div className="relative z-10 w-full max-w-6xl mx-4 bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden grid lg:grid-cols-12 min-h-[600px]">
        {/* LEFT SIDE PANEL - Arrives from the Left */}
        <motion.div
          initial={{ opacity: 0, x: -120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative bg-gradient-to-br from-pink-500 via-rose-500 to-fuchsia-600 flex flex-col justify-between p-8 md:p-12 text-white overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px] pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/[0.04] pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/[0.04] pointer-events-none" />

          {/* Inner Content Orchestration */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={contentContainerVariants}
            className="w-full h-full flex flex-col justify-between relative z-10"
          >
            <div>
              {/* Logo */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-3 mb-10"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-xl backdrop-blur-md">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="2"
                      y="7"
                      width="20"
                      height="14"
                      rx="2"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <path
                      d="M8 7V5a4 4 0 018 0v2"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-3xl font-extrabold tracking-tight text-white">
                  Hirely
                </span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-2xl font-bold leading-snug mb-4 tracking-tight drop-shadow-sm"
              >
                Welcome back to your professional network
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-sm text-pink-100 leading-relaxed mb-10"
              >
                Sign in to manage your projects, connect with workers, and grow
                your business.
              </motion.p>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 bg-white/[0.12] border border-white/10 rounded-2xl px-5 py-4 mb-8 backdrop-blur-sm shadow-inner"
              >
                {[
                  ["50K+", "Skilled Workers"],
                  ["12K+", "Projects Done"],
                  ["98%", "Satisfaction"],
                ].map(([num, lbl], i, arr) => (
                  <div key={lbl} className="flex items-center gap-4 flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <span className="text-xl font-extrabold tracking-tight">
                        {num}
                      </span>
                      <span className="text-[10px] text-pink-100/70 text-center mt-0.5 whitespace-nowrap">
                        {lbl}
                      </span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="w-px h-8 bg-white/20" />
                    )}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Testimonial */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -3 }}
              className="relative bg-white/15 border border-white/20 rounded-2xl p-5 shadow-lg backdrop-blur-md"
            >
              <div className="flex text-amber-300 mb-3 text-xs tracking-wider">
                ★★★★★
              </div>
              <p className="text-sm text-white/95 italic leading-relaxed mb-4">
                "{currentReview.review}"
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-white to-pink-100 text-pink-600 flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-md">
                  {currentReview.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">
                    {currentReview.name}
                  </div>
                  <div className="text-xs text-pink-200 mt-0.5">
                    Client, {currentReview.city}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE PANEL - Arrives from the Right */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white/70"
        >
          {/* Inner Content Orchestration */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={contentContainerVariants}
            className="w-full max-w-md"
          >
            <motion.div variants={itemVariants} className="mb-7">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1.5">
                Sign in to Hirely
              </h1>
              <p className="text-slate-500 text-sm">
                Enter your credentials to access your account
              </p>
            </motion.div>

            {/* Social buttons */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-3 mb-5"
            >
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-200 rounded-xl bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer font-serif"
              >
                <svg width="17" height="17" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-200 rounded-xl bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer font-serif"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="#0A66C2">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </button>
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-6"
            >
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
                or sign in with email
              </span>
              <div className="flex-1 h-px bg-slate-200" />
            </motion.div>

            {/* Alert */}
            {alert.msg && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm font-medium mb-5 leading-relaxed
                ${alert.type === "success" ? "bg-green-50 border border-green-200 text-green-700" : "bg-red-50 border border-red-200 text-red-600"}`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5
                  ${alert.type === "success" ? "bg-green-500" : "bg-red-500"}`}
                >
                  {alert.type === "success" ? "✓" : "!"}
                </span>
                {alert.msg}
              </motion.div>
            )}

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
              noValidate
            >
              {/* Email */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-1.5"
              >
                <label className="text-sm font-semibold text-slate-900">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none flex items-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <input
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 bg-slate-50 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400 font-serif"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handle}
                    autoComplete="email"
                    required
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-1.5"
              >
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-900">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs font-semibold text-pink-600 hover:underline no-underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none flex items-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                  </span>
                  <input
                    className="w-full pl-10 pr-11 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 bg-slate-50 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400 font-serif"
                    type={showPass ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handle}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer p-1 flex items-center"
                  >
                    {showPass ? (
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </motion.div>

              {/* Remember me */}
              <motion.label
                variants={itemVariants}
                className="flex items-center gap-2.5 cursor-pointer select-none"
              >
                <div className="relative flex-shrink-0">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <div className="w-4 h-4 border-[1.5px] border-slate-300 rounded bg-slate-50 peer-checked:bg-pink-600 peer-checked:border-pink-600 transition-all flex items-center justify-center">
                    {remember && (
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <polyline
                          points="2,6 5,9 10,3"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-slate-700">
                  Keep me signed in for 30 days
                </span>
              </motion.label>

              {/* Submit */}
              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={loading}
                className="w-full py-3.5 mt-1 bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-600 text-white font-bold text-base rounded-xl shadow-lg hover:opacity-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 border-none cursor-pointer font-serif"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <span className="text-lg leading-none">→</span>
                  </>
                )}
              </motion.button>
            </form>

            <motion.p
              variants={itemVariants}
              className="text-center mt-5 text-sm text-slate-500"
            >
              Don't have an account?{" "}
              <button
                onClick={() => onNavigate?.("register")}
                className="text-pink-600 font-bold hover:underline bg-transparent border-none cursor-pointer p-0 text-sm font-serif"
              >
                Create one free
              </button>
            </motion.p>

            {/* Trust badges */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-3 mt-6 pt-5 border-t border-slate-100"
            >
              {[
                [
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>,
                  "SSL Secured",
                ],
                [
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>,
                  "256-bit Encryption",
                ],
                [
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>,
                  "GDPR Compliant",
                ],
              ].map(([icon, label], i, arr) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <span className="text-slate-400">{icon}</span>
                    {label}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                  )}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
