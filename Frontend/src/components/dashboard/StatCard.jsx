import { motion } from "framer-motion";

const StatCard = ({ icon, label, value, sub, color = "navy", loading }) => {
  const colors = {
    navy:    "bg-[#0b1628] text-white",
    amber:   "bg-amber-500 text-white",
    blue:    "bg-blue-500 text-white",
    emerald: "bg-emerald-500 text-white",
    red:     "bg-red-500 text-white",
  };

  const gradients = {
    navy:    "from-[#0b1628]/5 to-transparent",
    amber:   "from-amber-500/5 to-transparent",
    blue:    "from-blue-500/5 to-transparent",
    emerald: "from-emerald-500/5 to-transparent",
    red:     "from-red-500/5 to-transparent",
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 animate-pulse">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-gray-200" />
        </div>
        <div className="h-7 w-16 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-24 bg-gray-100 rounded" />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white rounded-2xl border border-gray-100 shadow-sm p-5 cursor-default overflow-hidden group"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[color]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${colors[color]}`}>
            {icon}
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-900 font-serif leading-none mb-1">{value}</p>
        <p className="text-sm font-semibold text-gray-600 font-sans">{label}</p>
        {sub && <p className="text-xs text-gray-400 font-sans mt-0.5">{sub}</p>}
      </div>
    </motion.div>
  );
};

export default StatCard;
