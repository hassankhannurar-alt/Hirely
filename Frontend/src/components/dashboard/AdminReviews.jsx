import { useEffect, useState, useCallback } from "react";
import { Trash2, Star } from "lucide-react";
import adminApi from "../../utils/adminApi";
import ConfirmModal from "./ConfirmModal";
import {
  AdminSearch, AdminSelect, AdminPagination,
  AdminEmpty, TableSkeleton,
} from "./AdminShared";

const RATING_OPTIONS = [1, 2, 3, 4, 5].map((r) => ({ value: String(r), label: `${r} Star${r > 1 ? "s" : ""}` }));

const StarDisplay = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={13}
        className={i < rating ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"}
      />
    ))}
    <span className="text-xs font-semibold text-gray-700 font-sans ml-1">{rating}</span>
  </div>
);

const AdminReviews = () => {
  const [reviews,    setReviews]    = useState([]);
  const [total,      setTotal]      = useState(0);
  const [page,       setPage]       = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search,     setSearch]     = useState("");
  const [ratingF,    setRatingF]    = useState("");
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [delId,      setDelId]      = useState(null);
  const [deleting,   setDeleting]   = useState(false);

  const fetchReviews = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await adminApi.get("/reviews", {
        params: { search, rating: ratingF, page, limit: 10 },
      });
      setReviews(res.data.reviews);
      setTotal(res.data.total);
      setTotalPages(res.data.totalPages);
    } catch {
      setError("Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  }, [search, ratingF, page]);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);
  useEffect(() => { setPage(1); }, [search, ratingF]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await adminApi.delete(`/reviews/${delId}`);
      setDelId(null);
      fetchReviews();
    } catch {
      setError("Failed to delete review.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Reviews</h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">Moderate all reviews on Hirely.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
          <AdminSearch value={search} onChange={setSearch} placeholder="Search by client, worker, comment…" />
          <AdminSelect value={ratingF} onChange={setRatingF} options={RATING_OPTIONS} placeholder="All Ratings" />
          <span className="ml-auto text-xs text-gray-400 font-sans">{total} reviews</span>
        </div>

        {error && <div className="px-5 py-3 text-sm text-red-500 font-sans">{error}</div>}

        {loading ? (
          <TableSkeleton cols={5} rows={8} />
        ) : reviews.length === 0 ? (
          <AdminEmpty icon={<Star size={24} />} message="No reviews found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["Client", "Worker", "Rating", "Comment", "Date", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 font-sans uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {reviews.map((r) => {
                  const clientName = r.clientId?.name || "—";
                  const workerName = r.workerId?.userId?.name || r.workerId?.profession || "—";
                  const dateStr    = r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" }) : "—";
                  return (
                    <tr key={r._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-semibold text-gray-900 font-sans">{clientName}</p>
                        <p className="text-xs text-gray-400 font-sans">{r.clientId?.email || ""}</p>
                      </td>
                      <td className="px-5 py-3.5 text-sm font-semibold text-gray-900 font-sans">{workerName}</td>
                      <td className="px-5 py-3.5"><StarDisplay rating={r.rating} /></td>
                      <td className="px-5 py-3.5 max-w-[200px]">
                        <p className="text-sm text-gray-600 font-sans truncate">{r.comment || "—"}</p>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-500 font-sans whitespace-nowrap">{dateStr}</td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => setDelId(r._id)}
                          className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete review"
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
        title="Delete Review"
        message="This will permanently delete the review. This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDelId(null)}
        loading={deleting}
      />
    </div>
  );
};

export default AdminReviews;
