import { useEffect, useState, useCallback } from "react";
import { Trash2, CalendarDays } from "lucide-react";
import adminApi from "../../utils/adminApi";
import BookingStatusBadge from "./BookingStatusBadge";
import ConfirmModal from "./ConfirmModal";
import {
  AdminSearch, AdminSelect, AdminPagination,
  AdminEmpty, TableSkeleton,
} from "./AdminShared";

const STATUS_OPTIONS = [
  { value: "pending",   label: "Pending"   },
  { value: "accepted",  label: "Accepted"  },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

const AdminBookings = () => {
  const [bookings,   setBookings]   = useState([]);
  const [total,      setTotal]      = useState(0);
  const [page,       setPage]       = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search,     setSearch]     = useState("");
  const [statusF,    setStatusF]    = useState("");
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [delId,      setDelId]      = useState(null);
  const [deleting,   setDeleting]   = useState(false);
  const [updating,   setUpdating]   = useState(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await adminApi.get("/bookings", {
        params: { search, status: statusF, page, limit: 10 },
      });
      setBookings(res.data.bookings);
      setTotal(res.data.total);
      setTotalPages(res.data.totalPages);
    } catch {
      setError("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  }, [search, statusF, page]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);
  useEffect(() => { setPage(1); }, [search, statusF]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await adminApi.delete(`/bookings/${delId}`);
      setDelId(null);
      fetchBookings();
    } catch {
      setError("Failed to delete booking.");
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    setUpdating(id);
    try {
      await adminApi.patch(`/bookings/${id}/status`, { status });
      setBookings((prev) =>
        prev.map((b) => b._id === id ? { ...b, status } : b)
      );
    } catch {
      setError("Failed to update status.");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Bookings</h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">View and manage all bookings on Hirely.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
          <AdminSearch value={search} onChange={setSearch} placeholder="Search client, worker, service…" />
          <AdminSelect value={statusF} onChange={setStatusF} options={STATUS_OPTIONS} placeholder="All Statuses" />
          <span className="ml-auto text-xs text-gray-400 font-sans">{total} bookings</span>
        </div>

        {error && <div className="px-5 py-3 text-sm text-red-500 font-sans">{error}</div>}

        {loading ? (
          <TableSkeleton cols={7} rows={8} />
        ) : bookings.length === 0 ? (
          <AdminEmpty icon={<CalendarDays size={24} />} message="No bookings found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["Client", "Worker", "Service", "Date", "Price", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 font-sans uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.map((b) => {
                  const clientName = b.clientId?.name || "—";
                  const workerName = b.workerId?.userId?.name || b.workerId?.profession || "—";
                  const dateStr    = b.date ? new Date(b.date).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" }) : "—";
                  return (
                    <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-semibold text-gray-900 font-sans">{clientName}</p>
                        <p className="text-xs text-gray-400 font-sans">{b.clientId?.email || ""}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-semibold text-gray-900 font-sans">{workerName}</p>
                        <p className="text-xs text-gray-400 font-sans">{b.workerId?.profession || ""}</p>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-700 font-sans">{b.service || "—"}</td>
                      <td className="px-5 py-3.5 text-sm text-gray-600 font-sans">{dateStr}</td>
                      <td className="px-5 py-3.5 text-sm font-semibold text-gray-900 font-sans">
                        Rs. {Number(b.price || 0).toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          value={b.status}
                          disabled={updating === b._id}
                          onChange={(e) => handleStatusChange(b._id, e.target.value)}
                          className="text-xs font-semibold font-sans border border-gray-200 rounded-lg px-2 py-1.5 bg-white outline-none focus:border-[#0b1628] cursor-pointer disabled:opacity-50"
                        >
                          {STATUS_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => setDelId(b._id)}
                          className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete booking"
                        >
                          <Trash2 size={15} />
                        </button>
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
        title="Delete Booking"
        message="This will permanently delete the booking record."
        onConfirm={handleDelete}
        onCancel={() => setDelId(null)}
        loading={deleting}
      />
    </div>
  );
};

export default AdminBookings;
