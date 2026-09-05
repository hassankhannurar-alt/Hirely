import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Bell, CheckCheck, X } from "lucide-react";
import logoImg from "../assets/logo.png";
import { isAuthenticated, getUserInfo, getToken } from "../utils/auth";

const PUBLIC_LINKS = [
  { to: "/", label: "Home" },
  { to: "/find-workers", label: "Find Workers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const userInfo = isAuthenticated() ? getUserInfo() : null;
  const role = ["client", "worker", "admin"].includes(userInfo?.role)
    ? userInfo.role
    : null;
  const isGuest = !role;
  const links =
    role === "admin"
      ? [{ to: "/dashboard", label: "Admin Dashboard" }]
      : isGuest
        ? [
            PUBLIC_LINKS[0],
            PUBLIC_LINKS[1],
            { to: "/register", label: "Become a Worker" },
            PUBLIC_LINKS[2],
            PUBLIC_LINKS[3],
          ]
        : PUBLIC_LINKS;

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  const fetchNotifications = async () => {
    if (!isAuthenticated()) return;

    try {
      const { data } = await axios.get(
        "http://localhost:7000/notification/my",
        {
          headers: { Authorization: `Bearer ${getToken()}` },
        },
      );
      setNotifications(data.notifications || []);
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  };

  useEffect(() => {
    if (!isAuthenticated()) return;
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000);
    return () => clearInterval(interval);
  }, [userInfo?._id]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    localStorage.removeItem("hr_email");
    setIsOpen(false);
    setShowNotifications(false);
    navigate("/", { replace: true });
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.patch(
        `http://localhost:7000/notification/${notificationId}/read`,
        {},
        { headers: { Authorization: `Bearer ${getToken()}` } },
      );
      setNotifications((prev) =>
        prev.map((n) =>
          n._id === notificationId ? { ...n, isRead: true } : n,
        ),
      );
    } catch (error) {
      console.error("Failed to mark notification as read", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.patch(
        "http://localhost:7000/notification/read-all",
        {},
        { headers: { Authorization: `Bearer ${getToken()}` } },
      );
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (error) {
      console.error("Failed to mark all notifications as read", error);
    }
  };

  const handleNotificationClick = async (notification) => {
    if (!notification) return;

    if (!notification.isRead) {
      await markAsRead(notification._id);
    }

    if (notification.type === "REVIEW_REQUEST" && notification.workerId?._id) {
      navigate(`/worker/${notification.workerId._id}#reviews`);
    }

    setShowNotifications(false);
  };

  const activeStyle = ({ isActive }) =>
    `relative text-[16px] font-medium font-serif transition-colors duration-200 md:px-1 md:py-2 ${
      isActive
        ? "text-[#0b1628] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#0b1628]"
        : "text-gray-600 hover:text-[#0b1628]"
    }`;

  const LinkList = ({ mobile = false }) => (
    <>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={() => mobile && setIsOpen(false)}
          className={activeStyle}
          end={link.to === "/"}
        >
          {link.label}
        </NavLink>
      ))}
    </>
  );

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex-shrink-0 flex items-center">
            <img
              src={logoImg}
              alt="Hirely Logo"
              className="h-16 w-auto object-contain"
            />
          </Link>
          <div className="hidden md:flex space-x-8 items-center">
            <LinkList />
          </div>
          <div className="hidden md:flex items-center space-x-6">
            {role ? (
              <>
                {role !== "admin" && (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowNotifications((prev) => !prev)}
                      className={`relative flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100 transition-all duration-200 ${
                        unreadCount > 0
                          ? "hover:border-amber-300 hover:text-amber-600"
                          : ""
                      }`}
                      aria-label="Notifications"
                    >
                      <Bell
                        size={18}
                        className={`transition-transform duration-200 ${
                          showNotifications ? "rotate-12" : ""
                        } ${unreadCount > 0 ? "text-amber-600" : ""}`}
                      />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white animate-pulse">
                          {unreadCount > 9 ? "9+" : unreadCount}
                        </span>
                      )}
                    </button>

                    {showNotifications && (
                      <div className="absolute right-0 top-12 w-[360px] rounded-2xl border border-slate-200 bg-white shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Bell size={16} className="text-slate-700" />
                            <span className="text-sm font-semibold text-slate-800">
                              Notifications
                            </span>
                          </div>
                          {unreadCount > 0 && (
                            <button
                              type="button"
                              onClick={markAllAsRead}
                              className="text-xs text-[#0b1628] font-medium hover:underline"
                            >
                              Mark all read
                            </button>
                          )}
                        </div>

                        <div className="max-h-[380px] overflow-y-auto p-2">
                          {notifications.length === 0 ? (
                            <div className="px-3 py-6 text-center text-sm text-slate-500">
                              No notifications yet.
                            </div>
                          ) : (
                            notifications.map((notification) => (
                              <div
                                key={notification._id}
                                onClick={() =>
                                  handleNotificationClick(notification)
                                }
                                className={`rounded-xl border p-3 mb-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                                  notification.isRead
                                    ? "border-slate-200 bg-slate-50 hover:bg-slate-100"
                                    : "border-amber-200 bg-amber-50 hover:bg-amber-100"
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1">
                                    <p className="text-sm font-bold text-slate-800">
                                      {notification.title}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                                      {notification.message}
                                    </p>
                                  </div>
                                  {!notification.isRead && (
                                    <span className="mt-0.5 h-2.5 w-2.5 rounded-full bg-amber-500 shrink-0" />
                                  )}
                                </div>

                                {notification.type === "REVIEW_REQUEST" && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleNotificationClick(notification);
                                    }}
                                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#0b1628] px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                                  >
                                    Rate Your Professional
                                  </button>
                                )}

                                {notification.type === "JOB_COMPLETED" && (
                                  <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
                                    <CheckCheck size={12} />
                                    Job completed
                                  </div>
                                )}

                                <div className="mt-2 text-[11px] text-slate-400">
                                  {new Date(
                                    notification.createdAt,
                                  ).toLocaleString([], {
                                    month: "short",
                                    day: "numeric",
                                    hour: "numeric",
                                    minute: "2-digit",
                                  })}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {role !== "admin" && (
                  <Link
                    to="/dashboard"
                    className="text-gray-700 hover:text-[#0b1628] font-serif text-[16px] font-medium transition-colors duration-200"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-[#1e293b] text-white px-6 py-2.5 rounded-md font-serif text-[16px] font-medium hover:bg-slate-800 transition-colors duration-200 shadow-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-[#0b1628] font-serif text-[16px] font-medium transition-colors duration-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-[#1e293b] text-white px-6 py-2.5 rounded-md font-serif text-[16px] font-medium hover:bg-slate-800 transition-colors duration-200 shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen((open) => !open)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-slate-900 hover:bg-gray-100 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      <div
        className={`${isOpen ? "block" : "hidden"} md:hidden bg-white border-t border-gray-100 shadow-lg`}
        id="mobile-menu"
      >
        <div className="px-4 pt-3 pb-6 space-y-3 flex flex-col">
          <LinkList mobile />
          <div className="pt-4 pb-2 border-t border-gray-200 mt-2 flex flex-col space-y-3">
            {role ? (
              <>
                {role !== "admin" && (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="text-center text-gray-700 hover:text-slate-900 py-2 font-serif text-[16px]"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-[#1e293b] text-white text-center px-4 py-2.5 rounded-md font-serif text-[16px] font-medium hover:bg-slate-800"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center text-gray-700 hover:text-slate-900 py-2 font-serif text-[16px]"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="bg-[#1e293b] text-white text-center px-4 py-2.5 rounded-md font-serif text-[16px] font-medium hover:bg-slate-800"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
