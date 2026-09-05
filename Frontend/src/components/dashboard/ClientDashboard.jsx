import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, Clock, CheckCircle, XCircle,
  CalendarDays, MapPin, DollarSign, Search,
} from "lucide-react";
import { getToken } from "../../utils/auth";
import StatCard from "./StatCard";
import BookingStatusBadge from "./BookingStatusBadge";
import { StatsSkeleton, BookingsSkeleton } from "./DashboardSkeleton";

const BASE = "http://localhost:7000";

// ── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;
  const ok = toast.type === "success";
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-semibold font-sans max-w-xs
        ${ok ? "bg-white border-emerald-200 text-emerald-800" : "bg-white border-red-200 text-red-700"}`}
    >
      {ok ? <CheckCircle size={16} className="text-emerald-500 shrink-0" /> : <XCircle size={16} className="text-red-500 shrink-0" />}
      {toast.msg}
    </motion.div>
  );
};

// ── Empty State ───────────────────────────────────────────────────────────────
const EmptyBookings = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-4 shadow-inner">
        <Search size={28} className="text-gray-400" />
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0b1628] flex items-center justify-center">
          <span className="text-white text-xs">+</span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-900 font-serif mb-1">No bookings yet</h3>
      <p className="text-sm text-gray-500 font-sans mb-5 max-w-xs">
        Find a skilled professional for your next service.
      </p>
      <button
        onClick={() => navigate("/find-workers")}
        className="bg-[#0b1628] text-white px-5 py-2.5 rounded-xl text-sm font-semibold font-sans hover:bg-slate-700 transition-all duration-200 shadow-sm hover:shadow-md"
      >
        Find Workers
      </button>
    </div>
  );
};

// ── Main ──────────────────────────────────────────────────────────────────────
const ClientDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [toast,    setToast]    = useState(null);
  const [acting,   setActing]   = useState(null); // bookingId being actioned

  const showToast = (type, msg) => setToast({ type, msg });

  const handleAuthError = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    navigate("/login", { state: { expired: true } });
  }, [navigate]);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE}/booking/client/${user._id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setBookings(res.data.bookings || []);
    } catch (err) {
      if (err.response?.status === 401) { handleAuthError(); return; }
      const message = err.response?.status === 403
        ? "You are not authorized to view these bookings."
        : err.response?.status === 404
          ? "Client or worker not found."
          : err.response?.status === 500
            ? "Something went wrong. Please try again."
            : "Failed to load bookings. Please refresh.";
      showToast("error", message);
    } finally {
      setLoading(false);
    }
  }, [user._id, handleAuthError]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const cancelBooking = async (id) => {
    setActing(id);
    try {
      await axios.put(`${BASE}/booking/cancel/${id}`, {}, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      showToast("success", "Booking cancelled.");
      fetchBookings();
    } catch (err) {
      if (err.response?.status === 401) { handleAuthError(); return; }
      showToast("error", "Could not cancel booking.");
    } finally {
      setActing(null);
    }
  };

  // Stats derived from real data
  const total     = bookings.length;
  const pending   = bookings.filter((b) => b.status === "pending").length;
  const accepted  = bookings.filter((b) => b.status === "accepted").length;
  const completed = bookings.filter((b) => b.status === "completed").length;

  const stats = [
    { icon: <Briefcase size={18} />,    label: "Total Bookings",    value: total,     color: "navy"    },
    { icon: <Clock size={18} />,        label: "Pending",           value: pending,   color: "amber"   },
    { icon: <CheckCircle size={18} />,  label: "Accepted",          value: accepted,  color: "blue"    },
    { icon: <CheckCircle size={18} />,  label: "Completed",         value: completed, color: "emerald" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <AnimatePresence>{toast && <Toast toast={toast} onClose={() => setToast(null)} />}</AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-serif">
            Welcome back, {user.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-sm text-gray-500 font-sans mt-0.5">
            Manage your bookings and service requests.
          </p>
        </div>
        <button
          onClick={() => navigate("/find-workers")}
          className="self-start sm:self-auto flex items-center gap-2 bg-[#0b1628] text-white px-4 py-2.5 rounded-xl text-sm font-semibold font-sans hover:bg-slate-700 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <Search size={15} />
          Find Workers
        </button>
      </div>

      {/* Stats */}
      {loading ? (
        <StatsSkeleton />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      )}

      {/* Bookings */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900 font-serif flex items-center gap-2">
            <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
            My Bookings
          </h2>
          <span className="text-xs text-gray-400 font-sans">{total} total</span>
        </div>

        {loading ? (
          <div className="p-5"><BookingsSkeleton /></div>
        ) : bookings.length === 0 ? (
          <EmptyBookings />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["Worker", "Service", "Date", "Price", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 font-sans uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.map((b) => {
                  const workerName = b.workerId?.userId?.name || b.workerId?.profession || "Worker";
                  const profession = b.workerId?.profession || "—";
                  const dateStr    = b.date ? new Date(b.date).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" }) : "—";
                  const canCancel  = b.status === "pending";

                  return (
                    <motion.tr
                      key={b._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-gray-50/80 transition-all duration-200 group border-l-2 border-l-transparent hover:border-l-[#0b1628]"
                    >
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-900 font-sans">{workerName}</p>
                          <p className="text-xs text-gray-400 font-sans">{profession}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-700 font-sans">{b.service || "—"}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600 font-sans">
                          <CalendarDays size={13} className="text-gray-400" />
                          {dateStr}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-900 font-sans">
                        Rs. {Number(b.price || 0).toLocaleString()}
                      </td>
                      <td className="px-5 py-4">
                        <BookingStatusBadge status={b.status} />
                      </td>
                      <td className="px-5 py-4">
                        {canCancel && (
                          <button
                            onClick={() => cancelBooking(b._id)}
                            disabled={acting === b._id}
                            className="text-xs font-semibold font-sans text-red-500 hover:text-red-700 border border-red-200 hover:border-red-300 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                          >
                            {acting === b._id ? "…" : "Cancel"}
                          </button>
                        )}
                        {b.status === "completed" && (
                          <span className="text-xs text-gray-400 font-sans">Completed ✓</span>
                        )}
                        {b.status === "cancelled" && (
                          <span className="text-xs text-gray-400 font-sans">Cancelled</span>
                        )}
                        {b.status === "accepted" && (
                          <span className="text-xs text-blue-500 font-semibold font-sans">In Progress</span>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;
