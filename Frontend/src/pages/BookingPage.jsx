import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  Calendar, Clock, MapPin, Phone, User,
  FileText, ChevronLeft, CheckCircle, AlertCircle, Loader2,
} from "lucide-react";
import { getToken, getUserInfo, isAuthenticated } from "../utils/auth";
import { getWorkerById } from "../services/workerApi";

const BASE_URL = "http://localhost:7000";

// ── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ type, message, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const isSuccess = type === "success";

  return (
    <div
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-start gap-3 px-5 py-4 rounded-2xl shadow-2xl border max-w-sm font-sans text-sm font-semibold
        ${isSuccess
          ? "bg-white border-emerald-200 text-emerald-800"
          : "bg-white border-red-200 text-red-700"
        }`}
      style={{ animation: "slideInDown 0.35s cubic-bezier(.22,1,.36,1) both" }}
    >
      {isSuccess
        ? <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        : <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
      }
      <span className="leading-snug">{message}</span>
      <style>{`
        @keyframes slideInDown {
          from { opacity: 0; transform: translate(-50%, -20px); }
          to   { opacity: 1; transform: translate(-50%, 0);     }
        }
      `}</style>
    </div>
  );
};

// ── Input wrapper ─────────────────────────────────────────────────────────────
const Field = ({ label, icon, required, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="flex items-center gap-1.5 text-xs font-sans font-semibold text-gray-700 uppercase tracking-wider">
      {icon}
      {label}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

const inputCls =
  "w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 bg-white font-sans outline-none transition-all duration-200 focus:border-[#0b1628] focus:ring-2 focus:ring-[#0b1628]/8 placeholder:text-gray-400 hover:border-gray-300";

// ── Main Page ─────────────────────────────────────────────────────────────────
const BookingPage = () => {
  const { workerId } = useParams();
  const navigate     = useNavigate();

  const [worker,  setWorker]  = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast,   setToast]   = useState(null);
  const [visible, setVisible] = useState(false);

  const userInfo = getUserInfo();

  const [form, setForm] = useState({
    clientName:          userInfo?.name || "",
    phone:               userInfo?.phone || "",
    address:             "",
    serviceDate:         "",
    preferredTime:       "",
    specialInstructions: "",
  });

  // Hard auth guard — belt-and-suspenders on top of ProtectedRoute
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", { replace: true });
      return;
    }
    // Fade in
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [navigate]);

  // Fetch worker info for display
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getWorkerById(workerId);
        setWorker(data.worker || data);
      } catch {
        setWorker(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [workerId]);

  const workerName = worker?.userId?.name || worker?.profession || "Professional Worker";
  const workerProf = worker?.profession   || "Skilled Worker";
  const workerImg  = worker?.profileImage || null;
  const workerPrice = worker?.pricing?.[0] || worker?.serviceCharges || 0;

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated()) {
      navigate("/login", { replace: true });
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(
        `${BASE_URL}/booking/create`,
        {
          workerId,
          service:  workerProf,
          date:     form.serviceDate,
          price:    workerPrice || 0,
        },
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
            "Content-Type": "application/json",
          },
        }
      );

      setToast({ type: "success", message: "Booking placed successfully!" });
      setTimeout(() => navigate("/dashboard"), 2000);

    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");
        navigate("/login", { replace: true, state: { expired: true } });
        return;
      }

      const status = err.response?.status;
      const message = status === 403
        ? "You are not authorized to create this booking."
        : status === 404
          ? "Client or worker not found."
          : status === 500
            ? "Something went wrong. Please try again."
            : err.response?.data?.message || "Booking failed. Please try again.";
      setToast({ type: "error", message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-serif pb-10">

      {/* Toast */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm font-sans font-semibold text-gray-500 hover:text-[#0b1628] transition-colors duration-200"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          <span className="text-gray-300 font-sans">/</span>
          <span className="text-sm font-sans font-semibold text-gray-800">Confirm Booking</span>
        </div>
      </div>

      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 py-8"
        style={{
          opacity:    visible ? 1 : 0,
          transform:  visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s cubic-bezier(.22,1,.36,1), transform 0.6s cubic-bezier(.22,1,.36,1)",
        }}
      >

        {/* ── Page heading ── */}
        <div className="mb-7">
          <span className="inline-flex items-center gap-1.5 bg-[#0b1628]/8 text-[#0b1628] text-xs font-sans font-semibold px-3.5 py-1.5 rounded-full mb-3 tracking-widest uppercase">
            <Calendar className="w-3 h-3" />
            New Booking
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
            Book a Professional
          </h1>
          <p className="text-sm text-gray-500 font-sans mt-1">
            Fill in the details below to confirm your service booking.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── LEFT: Form ── */}
          <div className="flex-1 min-w-0">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

              {/* Worker info (readonly) */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="text-sm font-bold text-gray-900 font-serif mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
                  Worker Details
                </h2>
                <div className="flex items-center gap-4">
                  {workerImg ? (
                    <img
                      src={workerImg}
                      alt={workerName}
                      className="w-14 h-14 rounded-xl object-cover border border-gray-100 shadow-sm shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[#0b1628] flex items-center justify-center text-white font-bold text-xl font-sans shrink-0">
                      {workerName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-gray-900 font-serif text-base">{loading ? "Loading…" : workerName}</p>
                    <p className="text-sm text-[#0b1628] font-semibold font-sans">{loading ? "" : workerProf}</p>
                    {!loading && workerPrice > 0 && (
                      <p className="text-xs text-gray-400 font-sans mt-0.5">
                        Starting from <span className="font-bold text-gray-700">Rs. {Number(workerPrice).toLocaleString()}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Client info */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
                <h2 className="text-sm font-bold text-gray-900 font-serif flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
                  Your Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full Name" icon={<User className="w-3 h-3 text-gray-400" />} required>
                    <input
                      className={inputCls}
                      type="text"
                      name="clientName"
                      placeholder="Your full name"
                      value={form.clientName}
                      onChange={handle}
                      required
                    />
                  </Field>

                  <Field label="Phone Number" icon={<Phone className="w-3 h-3 text-gray-400" />} required>
                    <input
                      className={inputCls}
                      type="tel"
                      name="phone"
                      placeholder="03001234567"
                      value={form.phone}
                      onChange={handle}
                      required
                    />
                  </Field>
                </div>

                <Field label="Service Address" icon={<MapPin className="w-3 h-3 text-gray-400" />} required>
                  <input
                    className={inputCls}
                    type="text"
                    name="address"
                    placeholder="Full address where service is needed"
                    value={form.address}
                    onChange={handle}
                    required
                  />
                </Field>
              </div>

              {/* Schedule */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
                <h2 className="text-sm font-bold text-gray-900 font-serif flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
                  Schedule
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Service Date" icon={<Calendar className="w-3 h-3 text-gray-400" />} required>
                    <input
                      className={inputCls}
                      type="date"
                      name="serviceDate"
                      value={form.serviceDate}
                      onChange={handle}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </Field>

                  <Field label="Preferred Time" icon={<Clock className="w-3 h-3 text-gray-400" />} required>
                    <input
                      className={inputCls}
                      type="time"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handle}
                      required
                    />
                  </Field>
                </div>
              </div>

              {/* Special instructions */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
                <h2 className="text-sm font-bold text-gray-900 font-serif flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
                  Additional Details
                </h2>
                <Field label="Special Instructions" icon={<FileText className="w-3 h-3 text-gray-400" />}>
                  <textarea
                    className={`${inputCls} resize-none leading-relaxed`}
                    name="specialInstructions"
                    placeholder="Any specific requirements, access instructions, or notes for the worker…"
                    value={form.specialInstructions}
                    onChange={handle}
                    rows={3}
                  />
                </Field>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 active:scale-[0.98] border border-gray-200 text-gray-700 font-sans font-bold text-sm py-3.5 rounded-xl transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#0b1628] hover:bg-slate-700 active:scale-[0.98] text-white font-sans font-bold text-sm py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Confirming…
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Confirm Booking
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

          {/* ── RIGHT: Summary card ── */}
          <div className="lg:w-72 shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 lg:sticky lg:top-20 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-gray-900 font-serif flex items-center gap-2">
                <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
                Booking Summary
              </h3>

              <div className="flex flex-col gap-3 text-sm font-sans">
                {[
                  { label: "Worker",   value: loading ? "—" : workerName },
                  { label: "Service",  value: loading ? "—" : workerProf },
                  { label: "Date",     value: form.serviceDate    || "Not set" },
                  { label: "Time",     value: form.preferredTime  || "Not set" },
                  { label: "Address",  value: form.address        || "Not set" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
                    <span className="text-gray-400 shrink-0">{label}</span>
                    <span className="font-semibold text-gray-800 text-right truncate max-w-[140px]">{value}</span>
                  </div>
                ))}
              </div>

              {workerPrice > 0 && (
                <div className="bg-[#0b1628]/5 rounded-xl px-4 py-3 flex items-center justify-between">
                  <span className="text-xs font-sans font-semibold text-gray-500 uppercase tracking-wider">Starting from</span>
                  <span className="text-base font-bold text-[#0b1628] font-serif">Rs. {Number(workerPrice).toLocaleString()}</span>
                </div>
              )}

              <p className="text-[11px] text-gray-400 font-sans leading-relaxed text-center">
                🔒 Your booking is secure. Final price confirmed by the worker.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookingPage;
