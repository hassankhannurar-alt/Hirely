import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Briefcase, User, LogOut,
  Search, DollarSign, Users, FileText, Star,
} from "lucide-react";

const NAV = {
  client: [
    { to: "/dashboard",    icon: <LayoutDashboard size={17} />, label: "Dashboard" },
    { to: "/find-workers", icon: <Search size={17} />,          label: "Find Workers" },
    { to: "/profile",      icon: <User size={17} />,            label: "My Profile"   },
  ],
  worker: [
    { to: "/dashboard",    icon: <LayoutDashboard size={17} />, label: "Dashboard" },
    { to: "/profile",      icon: <User size={17} />,            label: "My Profile" },
  ],
  admin: [
    { to: "/dashboard",        icon: <LayoutDashboard size={17} />, label: "Dashboard" },
    { to: "/admin/users",      icon: <Users size={17} />,           label: "Users"     },
    { to: "/admin/workers",    icon: <Briefcase size={17} />,       label: "Workers"   },
    { to: "/admin/bookings",   icon: <FileText size={17} />,        label: "Bookings"  },
    { to: "/admin/reviews",    icon: <Star size={17} />,            label: "Reviews"   },
  ],
};

const linkCls = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-sans font-semibold transition-all duration-200 ${
    isActive
      ? "bg-[#0b1628] text-white shadow-sm"
      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
  }`;

const DashboardSidebar = ({ role, user, onClose }) => {
  const navigate = useNavigate();
  const navItems = (role === "client" || role === "worker")
    ? [
        { to: "/dashboard", icon: <LayoutDashboard size={17} />, label: "Dashboard" },
        { to: "/profile", icon: <User size={17} />, label: "My Profile" },
        ...(role === "client" ? [{ to: "/find-workers", icon: <Search size={17} />, label: "Find Workers" }] : []),
      ]
    : NAV[role] || NAV.client;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    localStorage.removeItem("hr_email");
    navigate("/login");
  };

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <aside className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-gray-100">
        <span className="text-lg font-bold text-[#0b1628] font-serif tracking-tight">Hirely</span>
        <p className="text-xs text-gray-400 font-sans mt-0.5 capitalize">{role} Portal</p>
      </div>

      {/* User pill */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0b1628] flex items-center justify-center text-white text-xs font-bold font-sans shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 font-sans truncate">{user?.name || "User"}</p>
            <p className="text-xs text-gray-400 font-sans truncate">{user?.email || ""}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) =>
          item.disabled ? (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-sans font-semibold text-gray-300 cursor-not-allowed select-none"
            >
              {item.icon}
              {item.label}
              <span className="ml-auto text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full font-sans">Soon</span>
            </div>
          ) : (
            <NavLink key={item.label} to={item.to} className={linkCls} onClick={onClose} end={item.to === "/dashboard"}>
              {item.icon}
              {item.label}
            </NavLink>
          )
        )}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-sans font-semibold text-red-500 hover:bg-red-50 transition-colors duration-200"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
