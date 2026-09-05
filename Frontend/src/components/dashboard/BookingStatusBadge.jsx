const config = {
  pending:   { label: "Pending",   cls: "bg-amber-50 text-amber-700 border-amber-200" },
  accepted:  { label: "Accepted",  cls: "bg-blue-50 text-blue-700 border-blue-200"   },
  completed: { label: "Completed", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  cancelled: { label: "Cancelled", cls: "bg-red-50 text-red-600 border-red-200"      },
};

const BookingStatusBadge = ({ status }) => {
  const s = config[status] || { label: status, cls: "bg-gray-100 text-gray-600 border-gray-200" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-sans border ${s.cls}`}>
      {s.label}
    </span>
  );
};

export default BookingStatusBadge;
