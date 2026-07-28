import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Register({ onNavigate }) {
  const [role, setRole] = useState("client");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passStrength, setPassStrength] = useState(0);

  const [form, setForm] = useState({
    name: "",
    city: "",
    phone: "",
    bio: "",
    email: "",
    password: "",
    confirm: "",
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
    { label: "Weak", color: "bg-red-500", text: "text-red-500" },
    { label: "Fair", color: "bg-orange-400", text: "text-orange-400" },
    { label: "Good", color: "bg-yellow-400", text: "text-yellow-500" },
    { label: "Strong", color: "bg-green-500", text: "text-green-500" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      return toast.error("Passwords do not match.", { id: "validation" });
    }

    if (!agreed) {
      return toast.error(
        "Please agree to the Terms of Service and Privacy Policy.",
        { id: "validation" },
      );
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:7000/profile/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          city: form.city,
          phone: form.phone,
          bio: form.bio,
          email: form.email,
          password: form.password,
          role: role,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || `Welcome to Hirely, ${form.name}!`, {
          duration: 4000,
        });

        setForm({
          name: "",
          city: "",
          phone: "",
          bio: "",
          email: "",
          password: "",
          confirm: "",
        });
        setAgreed(false);
        setPassStrength(0);
      } else {
        toast.error(data.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      toast.error(
        "Unable to connect to server. Check your network or Backend terminal.",
      );
    } finally {
      setLoading(false);
    }
  };

  const EyeIcon = ({ open }) =>
    open ? (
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
    );

  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full bg-gradient-to-tr from-rose-100 via-pink-50 to-white font-sans antialiased text-slate-900 overflow-hidden flex items-center justify-center py-6 md:py-12">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-gradient-to-br from-pink-400/20 to-rose-300/30 blur-3xl animate-pulse duration-4000 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-gradient-to-tr from-fuchsia-400/20 to-pink-300/20 blur-3xl animate-pulse duration-3000 delay-1000 pointer-events-none" />

      <main className="relative z-10 w-full max-w-2xl mx-4">
        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-[0_0_0_1px_rgba(255,255,255,0.6),0_25px_60px_rgba(0,0,0,0.08)] border border-white/50 p-6 md:p-10">
          {/* Brand Logo Section Updated */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <img
              src="/images/logo.png"
              alt="Hirely Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Hirely
            </span>
          </div>

          <h1 className="text-center text-xl font-bold text-slate-900 mb-1 tracking-tight">
            Create an account
          </h1>

          <p className="text-center text-slate-500 text-xs mb-6">
            Join Hirely and connect with skilled professionals
          </p>

          <div className="grid grid-cols-2 bg-slate-200/60 p-1 gap-1 rounded-xl mb-4 max-w-md mx-auto">
            {[
              ["client", "I need help"],
              ["contractor", "I want to work"],
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setRole(val)}
                className={`flex items-center justify-center gap-2 py-2 px-4 rounded-[9px] text-xs font-semibold transition-all border-none cursor-pointer
                  ${role === val ? "bg-white text-slate-900 shadow-sm ring-1 ring-black/5" : "bg-transparent text-slate-600 hover:text-slate-800 hover:bg-white/40"}`}
              >
                {val === "client" ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M8 7V5a4 4 0 018 0v2" />
                  </svg>
                )}
                {label}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-700 mb-5 px-4 py-2.5 bg-white/60 border-l-[3px] border-pink-500 rounded-r-xl leading-relaxed shadow-sm text-center max-w-md mx-auto">
            {role === "client"
              ? "Create a client account to find and hire skilled workers for your projects."
              : "Create a worker account to showcase your skills and find great opportunities."}
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-900">
                  Full Name
                </label>
                <input
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handle}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-900">
                  City
                </label>
                <input
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400"
                  type="text"
                  name="city"
                  placeholder="Karachi"
                  value={form.city}
                  onChange={handle}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-900">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-900 border-r border-slate-200 pr-2.5 pointer-events-none">
                    +92
                  </span>
                  <input
                    type="text"
                    className="w-full pl-14 pr-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400"
                    name="phone"
                    placeholder="3001234567"
                    value={form.phone}
                    onChange={handle}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-900">
                  Email Address
                </label>
                <input
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handle}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-900 flex justify-between">
                Bio{" "}
                <span className="font-normal text-slate-400 text-[11px]">
                  {form.bio.length}/200
                </span>
              </label>
              <textarea
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none resize-none min-h-[50px] transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400 font-sans leading-relaxed"
                name="bio"
                placeholder={
                  role === "client"
                    ? "Describe your project needs..."
                    : "Describe your skills and experience..."
                }
                value={form.bio}
                onChange={handle}
                maxLength={200}
                rows={2}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-900">
                  Password
                </label>
                <div className="relative">
                  <input
                    className="w-full px-3.5 pr-11 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none transition focus:border-pink-500 focus:bg-white focus:ring-2 focus:ring-pink-500/10 placeholder:text-slate-400"
                    type={showPass ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handle}
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer p-1 flex items-center"
                  >
                    <EyeIcon open={showPass} />
                  </button>
                </div>

                {form.password && (
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex gap-1 flex-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-all ${i <= passStrength ? strengthMeta[passStrength]?.color : "bg-slate-200"}`}
                        />
                      ))}
                    </div>
                    <span
                      className={`text-[10px] font-semibold ${strengthMeta[passStrength]?.text}`}
                    >
                      {strengthMeta[passStrength]?.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-900">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    className={`w-full px-3.5 pr-11 py-2 border rounded-xl text-xs text-slate-900 bg-slate-50/80 outline-none transition focus:bg-white focus:ring-2 placeholder:text-slate-400
                      ${
                        form.confirm && form.confirm !== form.password
                          ? "border-red-400 focus:border-red-400 focus:ring-red-400/10"
                          : "border-slate-200 focus:border-pink-500 focus:ring-pink-500/10"
                      }`}
                    type={showConfirm ? "text" : "password"}
                    name="confirm"
                    placeholder="Confirm password"
                    value={form.confirm}
                    onChange={handle}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer p-1 flex items-center"
                  >
                    <EyeIcon open={showConfirm} />
                  </button>
                </div>

                {form.confirm && form.confirm !== form.password && (
                  <span className="text-[11px] text-red-500 font-medium mt-0.5">
                    Passwords do not match
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-1 pt-2 border-t border-slate-200/40">
              <label className="flex items-start gap-2 cursor-pointer select-none">
                <div className="relative flex-shrink-0 mt-0.5">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                  <div className="w-4 h-4 border-[1.5px] border-slate-300 rounded bg-slate-50 peer-checked:bg-pink-600 peer-checked:border-pink-600 transition-all flex items-center justify-center">
                    {agreed && (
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
                <span className="text-xs text-slate-700 leading-tight">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-pink-600 font-semibold hover:underline no-underline"
                  >
                    Terms
                  </a>{" "}
                  &{" "}
                  <a
                    href="#"
                    className="text-pink-600 font-semibold hover:underline no-underline"
                  >
                    Privacy
                  </a>
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="sm:w-auto px-6 py-2.5 bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-600 text-white font-bold text-xs rounded-xl shadow-md hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-1.5 border-none cursor-pointer"
              >
                {loading ? (
                  <>
                    <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="text-sm leading-none">→</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="text-center mt-4 text-xs text-slate-500">
            Already have an account?{" "}
            <button
              onClick={() => onNavigate?.("login")}
              className="text-pink-600 font-bold hover:underline bg-transparent border-none cursor-pointer p-0 text-xs"
            >
              Sign in
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
