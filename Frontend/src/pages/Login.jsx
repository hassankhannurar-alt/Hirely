import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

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

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", msg: "" });

  useEffect(() => {
    if (location.state?.expired) {
      setAlert({ type: "error", msg: "Your session has expired. Please login again." });
    } else if (location.state?.booking) {
      setAlert({ type: "booking", msg: "Please sign in to book this worker. It only takes a second!" });
    }
  }, [location.state]);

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
        // Save JWT Token
        localStorage.setItem("token", data.token);

        // Save Logged In User
        localStorage.setItem("userInfo", JSON.stringify(data.user));

        // Remember email
        if (remember) {
          localStorage.setItem("hr_email", form.email);
        }

        setAlert({
          type: "success",
          msg: data.message || "User logged in successfully",
        });

        // Redirect to Dashboard
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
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
    <div className="relative min-h-[calc(100vh-64px)] w-full bg-gradient-to-tr from-slate-100 via-slate-50 to-white font-serif antialiased flex items-center justify-center text-slate-900 overflow-hidden py-6 md:py-12">
      {/* BACKGROUND ANIMATED BLOBS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-gradient-to-br from-[#0b1628]/15 to-slate-600/15 blur-3xl animate-pulse duration-4000 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-gradient-to-tr from-[#0b1628]/15 to-slate-600/15 blur-3xl animate-pulse duration-3000 delay-1000 pointer-events-none" />

      {/* Main Container Card */}
      <div className="relative z-10 w-full max-w-6xl mx-4 bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden grid lg:grid-cols-12 min-h-[600px]">
        {/* LEFT SIDE PANEL - Arrives from the Left */}
        <motion.div
          initial={{ opacity: 0, x: -120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative bg-gradient-to-br from-[#0b1628] via-slate-700 to-slate-600 flex flex-col justify-between p-8 md:p-12 text-white overflow-hidden"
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
                className="flex items-center justify-center gap-3 mb-10"
              >
                <div className="flex items-center justify-center gap-2 mb-4 ">
                  <img
                    src={logo}
                    alt="Hirely"
                    className="h-14 w-auto object-contain brightness-0 invert drop-shadow-[0_4px_10px_rgba(0,0,0,0.15)]"
                  />
                </div>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-2xl font-bold leading-snug mb-4 tracking-tight drop-shadow-sm"
              >
                Welcome back to your professional network
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-sm text-slate-100 leading-relaxed mb-10"
              >
                Sign in to manage your projects, connect with workers, and grow
                your business.
              </motion.p>

              {/* Features */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-3"
              >
                {[
                  ["Find Skilled Workers", "Browse verified professionals in your area"],
                  ["Easy Booking", "Book services in just a few clicks"],
                  ["Trusted Reviews", "Read real feedback from other clients"],
                ].map(([title, desc], i) => (
                  <div key={title} className="flex items-start gap-3 bg-white/[0.12] border border-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div>
                      <span className="text-sm font-semibold text-white">{title}</span>
                      <p className="text-xs text-slate-200/70 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Trust note */}
            <motion.div
              variants={itemVariants}
              className="relative bg-white/15 border border-white/20 rounded-2xl p-5 shadow-lg backdrop-blur-md"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Secure & Trusted Platform</p>
                  <p className="text-xs text-slate-200/70">Your data is protected with industry-standard security</p>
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
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 bg-slate-50 outline-none transition focus:border-[#0b1628] focus:bg-white focus:ring-2 focus:ring-[#0b1628]/10 placeholder:text-slate-400 font-serif"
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
                    className="text-xs font-semibold text-[#0b1628] hover:underline no-underline"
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
                    className="w-full pl-10 pr-11 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 bg-slate-50 outline-none transition focus:border-[#0b1628] focus:bg-white focus:ring-2 focus:ring-[#0b1628]/10 placeholder:text-slate-400 font-serif"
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
                  <div className="w-4 h-4 border-[1.5px] border-slate-300 rounded bg-slate-50 peer-checked:bg-[#0b1628] peer-checked:border-[#0b1628] transition-all flex items-center justify-center">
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
                className="w-full py-3.5 mt-1 bg-gradient-to-r from-[#0b1628] via-slate-700 to-slate-600 text-white font-bold text-base rounded-xl shadow-lg hover:opacity-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 border-none cursor-pointer font-serif"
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
                onClick={() => navigate("/register")}
                className="text-[#0b1628] font-bold hover:underline bg-transparent border-none cursor-pointer p-0 text-sm font-serif"
              >
                Create one free
              </button>
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
