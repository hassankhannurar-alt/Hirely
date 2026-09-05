import { useEffect, useState, useCallback } from "react";
import { Trash2, Users } from "lucide-react";
import adminApi from "../../utils/adminApi";
import BookingStatusBadge from "./BookingStatusBadge";
import ConfirmModal from "./ConfirmModal";
import {
  AdminSearch, AdminSelect, AdminPagination,
  AdminEmpty, AdminError, TableSkeleton, SectionHeader,
} from "./AdminShared";

const ROLE_OPTIONS = [
  { value: "client", label: "Client" },
  { value: "worker", label: "Worker" },
  { value: "admin",  label: "Admin"  },
];

const RoleBadge = ({ role }) => {
  const cls = {
    client: "bg-blue-50 text-blue-700 border-blue-200",
    worker: "bg-purple-50 text-purple-700 border-purple-200",
    admin:  "bg-[#0b1628]/10 text-[#0b1628] border-[#0b1628]/20",
  }[role] || "bg-gray-100 text-gray-600 border-gray-200";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-sans border capitalize ${cls}`}>
      {role}
    </span>
  );
};

const AdminUsers = ({ currentUserId }) => {
  const [users,      setUsers]      = useState([]);
  const [total,      setTotal]      = useState(0);
  const [page,       setPage]       = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search,     setSearch]     = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [delId,      setDelId]      = useState(null);
  const [deleting,   setDeleting]   = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await adminApi.get("/users", {
        params: { search, role: roleFilter, page, limit: 10 },
      });
      setUsers(res.data.users);
      setTotal(res.data.total);
      setTotalPages(res.data.totalPages);
    } catch {
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter, page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  // Reset to page 1 on filter change
  useEffect(() => { setPage(1); }, [search, roleFilter]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await adminApi.delete(`/users/${delId}`);
      setDelId(null);
      fetchUsers();
    } catch {
      setError("Failed to delete user.");
    } finally {
      setDeleting(false);
    }
  };

  const initials = (name) =>
    name ? name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) : "U";

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Users</h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">Manage all registered users on Hirely.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
          <AdminSearch value={search} onChange={setSearch} placeholder="Search by name, email, city…" />
          <AdminSelect value={roleFilter} onChange={setRoleFilter} options={ROLE_OPTIONS} placeholder="All Roles" />
          <span className="ml-auto text-xs text-gray-400 font-sans">{total} users</span>
        </div>

        {error && <div className="px-5 py-3 text-sm text-red-500 font-sans">{error}</div>}

        {loading ? (
          <TableSkeleton cols={6} rows={8} />
        ) : users.length === 0 ? (
          <AdminEmpty icon={<Users size={24} />} message="No users found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["User", "Email", "Phone", "City", "Role", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 font-sans uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {u.image ? (
                          <img src={u.image} alt={u.name} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                        ) : (
                          <div className="w-8 h-8 rounded-lg bg-[#0b1628] flex items-center justify-center text-white text-xs font-bold font-sans shrink-0">
                            {initials(u.name)}
                          </div>
                        )}
                        <span className="text-sm font-semibold text-gray-900 font-sans">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600 font-sans">{u.email}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-600 font-sans">{u.phone || "—"}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-600 font-sans">{u.city || "—"}</td>
                    <td className="px-5 py-3.5"><RoleBadge role={u.role} /></td>
                    <td className="px-5 py-3.5">
                      {u._id !== currentUserId && (
                        <button
                          onClick={() => setDelId(u._id)}
                          className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete user"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <AdminPagination page={page} totalPages={totalPages} onPage={setPage} />
      </div>

      <ConfirmModal
        open={!!delId}
        title="Delete User"
        message="This will permanently delete the user and cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDelId(null)}
        loading={deleting}
      />
    </div>
  );
};

export default AdminUsers;
