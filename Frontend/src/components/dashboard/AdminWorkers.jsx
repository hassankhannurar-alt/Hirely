import { useEffect, useState, useCallback } from "react";
import { Trash2, Briefcase, ToggleLeft, ToggleRight } from "lucide-react";
import adminApi from "../../utils/adminApi";
import ConfirmModal from "./ConfirmModal";
import {
  AdminSearch, AdminPagination,
  AdminEmpty, AdminError, TableSkeleton, SectionHeader,
} from "./AdminShared";

const AvailBadge = ({ available }) => (
  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold font-sans border ${
    available
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "bg-red-50 text-red-600 border-red-200"
  }`}>
    <span className={`w-1.5 h-1.5 rounded-full ${available ? "bg-emerald-500" : "bg-red-500"}`} />
    {available ? "Available" : "Unavailable"}
  </span>
);

const AdminWorkers = () => {
  const [workers,    setWorkers]    = useState([]);
  const [total,      setTotal]      = useState(0);
  const [page,       setPage]       = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search,     setSearch]     = useState("");
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [delId,      setDelId]      = useState(null);
  const [deleting,   setDeleting]   = useState(false);
  const [toggling,   setToggling]   = useState(null);

  const fetchWorkers = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await adminApi.get("/workers", {
        params: { search, page, limit: 10 },
      });
      setWorkers(res.data.workers);
      setTotal(res.data.total);
      setTotalPages(res.data.totalPages);
    } catch {
      setError("Failed to load workers.");
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => { fetchWorkers(); }, [fetchWorkers]);
  useEffect(() => { setPage(1); }, [search]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await adminApi.delete(`/workers/${delId}`);
      setDelId(null);
      fetchWorkers();
    } catch {
      setError("Failed to delete worker.");
    } finally {
      setDeleting(false);
    }
  };

  const handleToggle = async (id) => {
    setToggling(id);
    try {
      const res = await adminApi.patch(`/workers/${id}/availability`);
      setWorkers((prev) =>
        prev.map((w) => w._id === id ? { ...w, availability: res.data.availability } : w)
      );
    } catch {
      setError("Failed to update availability.");
    } finally {
      setToggling(null);
    }
  };

  const DEFAULT_AVATAR = "https://ui-avatars.com/api/?background=0b1628&color=fff&size=80&name=";

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Workers</h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">Manage all worker profiles on Hirely.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
          <AdminSearch value={search} onChange={setSearch} placeholder="Search by profession, skills, location…" />
          <span className="ml-auto text-xs text-gray-400 font-sans">{total} workers</span>
        </div>

        {error && <div className="px-5 py-3 text-sm text-red-500 font-sans">{error}</div>}

        {loading ? (
          <TableSkeleton cols={7} rows={8} />
        ) : workers.length === 0 ? (
          <AdminEmpty icon={<Briefcase size={24} />} message="No workers found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["Worker", "Profession", "Location", "Rating", "Availability", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 font-sans uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {workers.map((w) => {
                  const name = w.userId?.name || "Worker";
                  const img  = w.profileImage || `${DEFAULT_AVATAR}${encodeURIComponent(name)}`;
                  return (
                    <tr key={w._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={img}
                            alt={name}
                            className="w-9 h-9 rounded-xl object-cover shrink-0 border border-gray-100"
                            onError={(e) => { e.target.src = `${DEFAULT_AVATAR}${encodeURIComponent(name)}`; }}
                          />
                          <div>
                            <p className="text-sm font-semibold text-gray-900 font-sans">{name}</p>
                            <p className="text-xs text-gray-400 font-sans">{w.userId?.email || ""}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-700 font-sans">{w.profession || "—"}</td>
                      <td className="px-5 py-3.5 text-sm text-gray-600 font-sans">{w.city || w.location || "—"}</td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-semibold text-gray-900 font-sans">
                          ⭐ {w.rating?.toFixed(1) || "0.0"}
                          <span className="text-xs text-gray-400 font-normal ml-1">({w.numReviews})</span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5"><AvailBadge available={w.availability} /></td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggle(w._id)}
                            disabled={toggling === w._id}
                            className="p-1.5 rounded-lg text-gray-500 hover:text-[#0b1628] hover:bg-gray-100 transition-colors disabled:opacity-40"
                            title="Toggle availability"
                          >
                            {w.availability
                              ? <ToggleRight size={18} className="text-emerald-500" />
                              : <ToggleLeft size={18} className="text-gray-400" />
                            }
                          </button>
                          <button
                            onClick={() => setDelId(w._id)}
                            className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete worker"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <AdminPagination page={page} totalPages={totalPages} onPage={setPage} />
      </div>

      <ConfirmModal
        open={!!delId}
        title="Delete Worker"
        message="This will permanently delete the worker profile and cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDelId(null)}
        loading={deleting}
      />
    </div>
  );
};

export default AdminWorkers;
