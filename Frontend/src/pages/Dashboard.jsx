import { useEffect, useState } from "react";
import { useNavigate, useLocation, Routes, Route, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { isAuthenticated, getUserInfo } from "../utils/auth";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import ClientDashboard from "../components/dashboard/ClientDashboard";
import WorkerDashboard from "../components/dashboard/WorkerDashboard";
import AdminOverview from "../components/dashboard/AdminOverview";
import AdminUsers from "../components/dashboard/AdminUsers";
import AdminWorkers from "../components/dashboard/AdminWorkers";
import AdminBookings from "../components/dashboard/AdminBookings";
import AdminReviews from "../components/dashboard/AdminReviews";

const SessionBanner = () => (
  <div className="fixed top-0 inset-x-0 z-50 bg-red-500 text-white text-sm font-semibold font-sans text-center py-2.5 px-4">
    Your session has expired. Please login again.
  </div>
);

const Dashboard = () => {
  const navigate     = useNavigate();
  const location     = useLocation();
  const [user,       setUser]       = useState(null);
  const [ready,      setReady]      = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const expired = location.state?.expired;

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", { replace: true });
      return;
    }
    setUser(getUserInfo());
    setReady(true);
  }, [navigate]);

  useEffect(() => { setSidebarOpen(false); }, [location.pathname]);

  if (!ready || !user) return null;

  const role = user.role || "client";

  const renderContent = () => {
    if (role === "worker") return <WorkerDashboard user={user} />;
    if (role === "admin") return (
      <Routes>
        <Route index element={<AdminOverview user={user} />} />
        <Route path="admin/users"    element={<AdminUsers currentUserId={user._id} />} />
        <Route path="admin/workers"  element={<AdminWorkers />} />
        <Route path="admin/bookings" element={<AdminBookings />} />
        <Route path="admin/reviews"  element={<AdminReviews />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    );
    return <ClientDashboard user={user} />;
  };

  return (
    <>
      {expired && <SessionBanner />}

      <div className={`flex min-h-[calc(100vh-80px)] bg-gray-50 ${expired ? "pt-10" : ""}`}>

        {/* Desktop sidebar */}
        <div className="hidden lg:flex lg:w-60 lg:shrink-0 lg:flex-col">
          <div className="sticky top-20 h-[calc(100vh-80px)] overflow-y-auto">
            <DashboardSidebar role={role} user={user} />
          </div>
        </div>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.div
                key="drawer"
                initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed top-0 left-0 z-50 w-64 h-full lg:hidden shadow-2xl"
              >
                <DashboardSidebar role={role} user={user} onClose={() => setSidebarOpen(false)} />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
          <div className="flex items-center gap-3 mb-5 lg:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Menu size={20} />
            </button>
            <span className="text-base font-bold text-gray-900 font-serif">Dashboard</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderContent()}
          </motion.div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
