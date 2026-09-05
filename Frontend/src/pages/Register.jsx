import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import logoImg from "../assets/logo.png";

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole]             = useState("client");
  const [showPass, setShowPass]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed]         = useState(false);
  const [loading, setLoading]       = useState(false);
  const [passStrength, setPassStrength] = useState(0);

  const [form, setForm] = useState({
    name: "", city: "", phone: "", bio: "",
    email: "", password: "", confirm: "",
  });

  const calcStrength = (p) => {
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (name === "password") setPassStrength(calcStrength(value));
  };

  const strengthMeta = [
    null,
    { label: "Weak",   color: "bg-red-500",    text: "text-red-500",    bar: "w-1/4" },
    { label: "Fair",   color: "bg-orange-400",  text: "text-orange-400", bar: "w-2/4" },
    { label: "Good",   color: "bg-yellow-400",  text: "text-yellow-500", bar: "w-3/4" },
    { label: "Strong", color: "bg-emerald-500", text: "text-emerald-600", bar: "w-full" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm)
      return toast.error("Passwords do not match.", { id: "validation" });
    if (!agreed)
      return toast.error("Please agree to the Terms of Service and Privacy Policy.", { id: "validation" });

    setLoading(true);
    try {
      const res = await fetch("http://localhost:7000/profile/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, city: form.city, phone: form.phone,
          bio: form.bio, email: form.email, password: form.password, role,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userInfo", JSON.stringify(data.user));

        toast.success(data.message || `Welcome to Hirely, ${form.name}!`, { duration: 4000 });
        setForm({ name: "", city: "", phone: "", bio: "", email: "", password: "", confirm: "" });
        setAgreed(false);
        setPassStrength(0);
        setTimeout(() => navigate("/dashboard"), 800);
      } else {
        toast.error(data.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      toast.error(error.message || "Unable to connect to server. Check your network or Backend terminal.");
    } finally {
      setLoading(false);
    }
  };

  const EyeIcon = ({ open }) =>
    open ? (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ) : (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );

  const inputClass =
    "w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white outline-none transition-all duration-200 focus:border-[#0b1628] focus:ring-2 focus:ring-[#0b1628]/8 placeholder:text-slate-400 hover:border-slate-300";

  const LabelText = ({ children, extra }) => (
    <label className="flex items-center justify-between mb-1.5">
      <span className="text-xs font-semibold text-slate-700 tracking-wide">{children}</span>
      {extra}
    </label>
  );

  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full bg-slate-50 font-sans antialiased text-slate-900 overflow-hidden flex items-center justify-center py-10 px-4">
      <Toaster position="top-center" reverseOrder={false} toastOptions={{ style: { fontSize: "13px", borderRadius: "12px" } }} />

      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#0b1628]/8 to-slate-400/8 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-gradient-to-tl from-[#0b1628]/8 to-slate-400/8 blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <main className="relative z-10 w-full max-w-xl">

        {/* ── Card ── */}
        <div className="bg-white rounded-3xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.07),0_20px_50px_-10px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">

          {/* Card top accent bar */}
          <div className="h-1 w-full bg-gradient-to-r from-[#0b1628] via-slate-600 to-slate-400" />

          <div className="px-8 pt-8 pb-9">

            {/* ── Brand ── */}
            <div className="flex flex-col items-center gap-1 mb-7">
              <img src={logoImg} alt="Hirely" className="h-14 w-auto object-contain" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
                Create your account
              </h1>
              <p className="text-slate-500 text-xs">
                Join Hirely and connect with skilled professionals
              </p>
            </div>

            {/* ── Role Switcher ── */}
            <div className="bg-slate-100 p-1 rounded-2xl grid grid-cols-2 gap-1 mb-5">
              {[
                {
                  val: "client", label: "I Need Help",
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  ),
                },
                {
                  val: "worker", label: "I Want to Work",
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M8 7V5a4 4 0 018 0v2" />
                    </svg>
                  ),
                },
              ].map(({ val, label, icon }) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setRole(val)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all duration-200 border-none cursor-pointer
                    ${role === val
                      ? "bg-[#0b1628] text-white shadow-md"
                      : "bg-transparent text-slate-500 hover:text-slate-700 hover:bg-white/60"
                    }`}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>

            {/* Role hint */}
            <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-6">
              <div className="w-1 h-full min-h-[32px] rounded-full bg-[#0b1628] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">
                {role === "client"
                  ? "Create a client account to find and hire skilled workers for your projects."
                  : "Create a worker account to showcase your skills and find great opportunities."}
              </p>
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>

              {/* Row 1 — Name + City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <LabelText>Full Name</LabelText>
                  <input className={inputClass} type="text" name="name"
                    placeholder="John Doe" value={form.name} onChange={handle} required />
                </div>
                <div>
                  <LabelText>City</LabelText>
                  <input className={inputClass} type="text" name="city"
                    placeholder="Karachi" value={form.city} onChange={handle} required />
                </div>
              </div>

              {/* Row 2 — Phone + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <LabelText>Phone Number</LabelText>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 border-r border-slate-200 pr-3 pointer-events-none select-none">
                      +92
                    </span>
                    <input
                      type="text"
                      className={`${inputClass} pl-14`}
                      name="phone"
                      placeholder="3001234567"
                      value={form.phone}
                      onChange={handle}
                      required
                    />
                  </div>
                </div>
                <div>
                  <LabelText>Email Address</LabelText>
                  <input className={inputClass} type="email" name="email"
                    placeholder="you@example.com" value={form.email} onChange={handle} required />
                </div>
              </div>

              {/* Bio */}
              <div>
                <LabelText
                  extra={
                    <span className="text-[11px] text-slate-400 font-normal">
                      {form.bio.length}/200
                    </span>
                  }
                >
                  Bio
                </LabelText>
                <textarea
                  className={`${inputClass} resize-none leading-relaxed`}
                  name="bio"
                  placeholder={role === "client" ? "Describe your project needs..." : "Describe your skills and experience..."}
                  value={form.bio}
                  onChange={handle}
                  maxLength={200}
                  rows={2}
                  required
                />
              </div>

              {/* Row 3 — Password + Confirm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Password */}
                <div>
                  <LabelText>Password</LabelText>
                  <div className="relative">
                    <input
                      className={`${inputClass} pr-11`}
                      type={showPass ? "text" : "password"}
                      name="password"
                      placeholder="Create a password"
                      value={form.password}
                      onChange={handle}
                      minLength={8}
                      required
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer p-0.5 flex items-center transition-colors">
                      <EyeIcon open={showPass} />
                    </button>
                  </div>
                  {form.password && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ${strengthMeta[passStrength]?.color} ${strengthMeta[passStrength]?.bar}`} />
                      </div>
                      <span className={`text-[10px] font-semibold shrink-0 ${strengthMeta[passStrength]?.text}`}>
                        {strengthMeta[passStrength]?.label}
                      </span>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <LabelText>Confirm Password</LabelText>
                  <div className="relative">
                    <input
                      className={`${inputClass} pr-11 ${
                        form.confirm && form.confirm !== form.password
                          ? "border-red-400 focus:border-red-400 focus:ring-red-400/10"
                          : ""
                      }`}
                      type={showConfirm ? "text" : "password"}
                      name="confirm"
                      placeholder="Confirm password"
                      value={form.confirm}
                      onChange={handle}
                      required
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer p-0.5 flex items-center transition-colors">
                      <EyeIcon open={showConfirm} />
                    </button>
                  </div>
                  {form.confirm && form.confirm !== form.password && (
                    <p className="text-[11px] text-red-500 font-medium mt-1.5 flex items-center gap-1">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      Passwords do not match
                    </p>
                  )}
                </div>
              </div>

              {/* ── Footer row: Terms + Submit ── */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-3 mt-1 border-t border-slate-100">

                {/* Terms checkbox */}
                <label className="flex items-start gap-2.5 cursor-pointer select-none group">
                  <div className="relative shrink-0 mt-0.5">
                    <input type="checkbox" className="sr-only peer"
                      checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                    <div className="w-4 h-4 border-[1.5px] border-slate-300 rounded-md bg-white peer-checked:bg-[#0b1628] peer-checked:border-[#0b1628] transition-all duration-200 flex items-center justify-center group-hover:border-[#0b1628]/50">
                      {agreed && (
                        <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                          <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="text-[#0b1628] font-semibold hover:underline">Terms</a>
                    {" & "}
                    <a href="#" className="text-[#0b1628] font-semibold hover:underline">Privacy Policy</a>
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="shrink-0 flex items-center justify-center gap-2 px-7 py-2.5 bg-[#0b1628] hover:bg-slate-800 active:scale-95 text-white font-semibold text-xs rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none border-none cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating…
                    </>
                  ) : (
                    <>
                      Create Account
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* ── Sign in link ── */}
            <p className="text-center mt-6 text-xs text-slate-500">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-[#0b1628] font-bold hover:underline bg-transparent border-none cursor-pointer p-0 text-xs"
              >
                Sign in →
              </button>
            </p>

          </div>
        </div>

      </main>
    </div>
  );
}
