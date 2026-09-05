import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Users, Briefcase, CalendarDays, Star,
  Clock, CheckCircle, XCircle, UserCheck,
} from "lucide-react";
import adminApi from "../../utils/adminApi";
import { AdminError } from "./AdminShared";

const StatCard = ({ icon, label, value, color, loading }) => {
  const colors = {
    navy:    "bg-[#0b1628] text-white",
    amber:   "bg-amber-500 text-white",
    blue:    "bg-blue-500 text-white",
    emerald: "bg-emerald-500 text-white",
    red:     "bg-red-500 text-white",
    purple:  "bg-purple-500 text-white",
    slate:   "bg-slate-500 text-white",
    orange:  "bg-orange-500 text-white",
  };
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 animate-pulse">
        <div className="w-10 h-10 rounded-xl bg-gray-200 mb-4" />
        <div className="h-7 w-14 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-24 bg-gray-100 rounded" />
      </div>
    );
  }
  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: "0 8px 30px rgba(0,0,0,0.10)" }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 cursor-default"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-gray-900 font-serif leading-none mb-1">{value ?? "—"}</p>
      <p className="text-sm font-semibold text-gray-600 font-sans">{label}</p>
    </motion.div>
  );
};

const BookingChart = ({ stats }) => {
  const items = [
    { label: "Pending",   value: stats.pendingBookings,   color: "#f59e0b" },
    { label: "Accepted",  value: stats.acceptedBookings,  color: "#3b82f6" },
    { label: "Completed", value: stats.completedBookings, color: "#10b981" },
    { label: "Cancelled", value: stats.cancelledBookings, color: "#ef4444" },
  ];
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-sm font-bold text-gray-900 font-serif flex items-center gap-2 mb-5">
        <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
        Bookings by Status
      </h3>
      <div className="flex items-end gap-4 h-32">
        {items.map((item) => (
          <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
            <span className="text-xs font-bold font-sans text-gray-700">{item.value}</span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(item.value / max) * 100}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-t-lg min-h-[4px]"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-[10px] font-sans text-gray-500 text-center leading-tight">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const UserDistChart = ({ stats }) => {
  const total = (stats.totalClients || 0) + (stats.totalWorkers || 0);
  const clientPct = total ? Math.round((stats.totalClients / total) * 100) : 50;
  const workerPct = 100 - clientPct;
  const r = 40, cx = 60, cy = 60, circ = 2 * Math.PI * r;
  const clientDash = (clientPct / 100) * circ;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-sm font-bold text-gray-900 font-serif flex items-center gap-2 mb-4">
        <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
        User Distribution
      </h3>
      <div className="flex items-center gap-6">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth="16" />
          <motion.circle
            cx={cx} cy={cy} r={r} fill="none" stroke="#0b1628" strokeWidth="16"
            strokeDasharray={`${clientDash} ${circ}`}
            strokeDashoffset={circ / 4} strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circ}` }}
            animate={{ strokeDasharray: `${clientDash} ${circ}` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <motion.circle
            cx={cx} cy={cy} r={r} fill="none" stroke="#3b82f6" strokeWidth="16"
            strokeDasharray={`${circ - clientDash} ${circ}`}
            strokeDashoffset={circ / 4 - clientDash} strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circ}` }}
            animate={{ strokeDasharray: `${circ - clientDash} ${circ}` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">{total}</text>
        </svg>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#0b1628]" />
            <span className="text-xs font-sans text-gray-600">Clients <strong>{stats.totalClients}</strong> ({clientPct}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-xs font-sans text-gray-600">Workers <strong>{stats.totalWorkers}</strong> ({workerPct}%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminOverview = ({ user }) => {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const fetchStats = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await adminApi.get("/stats");
      setStats(res.data);
    } catch {
      setError("Failed to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const cards = stats ? [
    { icon: <Users size={18} />,        label: "Total Users",        value: stats.totalUsers,        color: "navy"    },
    { icon: <UserCheck size={18} />,    label: "Total Clients",      value: stats.totalClients,      color: "blue"    },
    { icon: <Briefcase size={18} />,    label: "Total Workers",      value: stats.totalWorkers,      color: "slate"   },
    { icon: <CalendarDays size={18} />, label: "Total Bookings",     value: stats.totalBookings,     color: "purple"  },
    { icon: <Clock size={18} />,        label: "Pending Bookings",   value: stats.pendingBookings,   color: "amber"   },
    { icon: <CheckCircle size={18} />,  label: "Completed Bookings", value: stats.completedBookings, color: "emerald" },
    { icon: <XCircle size={18} />,      label: "Cancelled Bookings", value: stats.cancelledBookings, color: "red"     },
    { icon: <Star size={18} />,         label: "Avg Rating",         value: stats.avgRating,         color: "orange"  },
  ] : [];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">Here's what's happening on Hirely today.</p>
      </div>

      {error && <AdminError message={error} onRetry={fetchStats} />}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <StatCard key={i} loading />)
          : cards.map((c) => <StatCard key={c.label} {...c} />)
        }
      </div>

      {!loading && stats && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <BookingChart stats={stats} />
          <UserDistChart stats={stats} />
        </div>
      )}

      {!loading && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center">
              <Star size={22} className="text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 font-serif">{stats.totalReviews}</p>
              <p className="text-sm text-gray-500 font-sans">Total Reviews</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Star size={22} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 font-serif">{stats.avgRating} / 5</p>
              <p className="text-sm text-gray-500 font-sans">Platform Average Rating</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOverview;
