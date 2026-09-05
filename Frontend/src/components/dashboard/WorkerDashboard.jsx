import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, Clock, CheckCircle, XCircle,
  CalendarDays, DollarSign, TrendingUp,
  User, Phone, MapPin, Mail, X,
} from "lucide-react";
import { getToken } from "../../utils/auth";
import ProfileImageUpload from "../ProfileImageUpload";
import StatCard from "./StatCard";
import BookingStatusBadge from "./BookingStatusBadge";
import { StatsSkeleton, BookingsSkeleton, EarningsSkeleton } from "./DashboardSkeleton";

const BASE = "http://localhost:7000";

// ── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;
  const ok = toast.type === "success";
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-semibold font-sans max-w-xs
        ${ok ? "bg-white border-emerald-200 text-emerald-800" : "bg-white border-red-200 text-red-700"}`}
    >
      {ok ? <CheckCircle size={16} className="text-emerald-500 shrink-0" /> : <XCircle size={16} className="text-red-500 shrink-0" />}
      {toast.msg}
    </motion.div>
  );
};

// ── Action button ─────────────────────────────────────────────────────────────
const ActionBtn = ({ onClick, disabled, variant, children }) => {
  const cls = {
    accept:   "bg-blue-500 hover:bg-blue-600 text-white",
    complete: "bg-emerald-500 hover:bg-emerald-600 text-white",
    cancel:   "border border-red-200 text-red-500 hover:bg-red-50",
  }[variant];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`text-xs font-semibold font-sans px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 ${cls}`}
    >
      {disabled ? "…" : children}
    </button>
  );
};

// ── Client Profile Modal ─────────────────────────────────────────────────────
const ClientProfileModal = ({ client, booking, onClose }) => {
  if (!client) return null;
  const name = client.name || "Client";
  const phone = client.phone || "Not provided";
  const email = client.email || "Not provided";
  const city = client.city || "Not specified";
  const bio = client.bio || "No bio available.";
  const image = client.image || null;
  const dateStr = booking?.date
    ? new Date(booking.date).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })
    : "—";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0b1628] via-slate-700 to-slate-600 px-6 pt-6 pb-10 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X size={16} />
          </button>
          <div className="flex items-center gap-4 relative z-10">
            {image ? (
              <img src={image} alt={name} className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-lg" />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-xl font-bold font-sans shadow-lg border border-white/20">
                {name.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-white font-serif">{name}</h3>
              <p className="text-sm text-white/70 font-sans">Client</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5 space-y-4 -mt-4 relative z-10">
          {/* Contact Info Cards */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-50">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <Phone size={16} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">Phone</p>
                <a
                  href={`tel:${phone}`}
                  className="text-sm font-semibold text-gray-900 font-sans hover:text-[#0b1628] transition-colors"
                >
                  {phone}
                </a>
              </div>
              {phone !== "Not provided" && (
                <a
                  href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full hover:bg-emerald-100 transition-colors"
                >
                  WhatsApp
                </a>
              )}
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                <Mail size={16} className="text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">Email</p>
                <a
                  href={`mailto:${email}`}
                  className="text-sm font-semibold text-gray-900 font-sans hover:text-[#0b1628] transition-colors truncate block"
                >
                  {email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-9 h-9 rounded-lg bg-rose-50 flex items-center justify-center shrink-0">
                <MapPin size={16} className="text-rose-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider">City</p>
                <p className="text-sm font-semibold text-gray-900 font-sans">{city}</p>
              </div>
            </div>
          </div>

          {/* Bio */}
          {bio && bio !== "No bio available." && (
            <div className="bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
              <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider mb-1">About</p>
              <p className="text-sm text-gray-600 font-sans leading-relaxed">{bio}</p>
            </div>
          )}

          {/* Booking Info */}
          {booking && (
            <div className="bg-[#0b1628]/5 rounded-xl px-4 py-3 border border-[#0b1628]/10">
              <p className="text-[10px] text-gray-500 font-sans uppercase tracking-wider mb-2">Booking Details</p>
              <div className="grid grid-cols-2 gap-2 text-sm font-sans">
                <div>
                  <span className="text-gray-400 text-xs">Service</span>
                  <p className="font-semibold text-gray-900">{booking.service || "—"}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-xs">Date</span>
                  <p className="font-semibold text-gray-900">{dateStr}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-xs">Price</span>
                  <p className="font-semibold text-gray-900">Rs. {Number(booking.price || 0).toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-xs">Status</span>
                  <p className="font-semibold text-gray-900 capitalize">{booking.status || "—"}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-1">
            {phone !== "Not provided" && (
              <a
                href={`tel:${phone}`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0b1628] hover:bg-slate-700 text-white text-sm font-semibold font-sans py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <Phone size={15} />
                Call Client
              </a>
            )}
            {phone !== "Not provided" && (
              <a
                href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold font-sans py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const WorkerProfileSetup = ({ user, profile, onComplete, onAuthError, showToast }) => {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageError, setImageError] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({
    category: profile?.category?.join(", ") || "",
    location: profile?.location || user.city || "",
    pricing: profile?.pricing?.[0] ?? "",
    skills: profile?.skills || "",
    profession: profile?.profession || "",
    experience: profile?.experience || "",
    description: profile?.description || "",
    profileImage: profile?.profileImage || "",
    serviceCharges: profile?.serviceCharges ?? "",
    availability: profile?.availability ?? true,
  });

  useEffect(() => {
    if (!profile) return;
    setForm({
      category: profile.category?.join(", ") || "", location: profile.location || user.city || "",
      pricing: profile.pricing?.[0] ?? "", skills: profile.skills || "",
      profession: profile.profession || "", experience: profile.experience || "",
      description: profile.description || "", profileImage: profile.profileImage || "",
      serviceCharges: profile.serviceCharges ?? "", availability: profile.availability ?? true,
    });
  }, [profile, user.city]);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        category: form.category.split(",").map((item) => item.trim()).filter(Boolean),
        pricing: form.pricing ? [Number(form.pricing)] : [],
        serviceCharges: form.serviceCharges ? Number(form.serviceCharges) : undefined,
        city: user.city,
      };
      const response = profile
        ? await axios.put(`${BASE}/worker/me`, payload, {
          headers: { Authorization: `Bearer ${getToken()}` },
        })
        : await axios.post(`${BASE}/worker/create`, payload, {
        headers: { Authorization: `Bearer ${getToken()}` },
        });
      let savedWorker = response.data.worker;
      if (!profile && imageFile) {
        const imageBody = new FormData();
        imageBody.append("image", imageFile);
        const imageResponse = await axios.put(`${BASE}/worker/me/image`, imageBody, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        savedWorker = { ...savedWorker, profileImage: imageResponse.data.imageUrl };
      }
      showToast("success", profile ? "Your professional profile was updated." : "Your professional profile is ready.");
      onComplete(savedWorker);
    } catch (err) {
      if (err.response?.status === 401) { onAuthError(); return; }
      if (err.response?.status === 409) {
        showToast("success", "Your professional profile is already set up.");
        onComplete();
        return;
      }
      showToast("error", err.response?.data?.message || "Could not create your professional profile.");
    } finally {
      setSubmitting(false);
    }
  };

  const uploadImage = async (image) => {
    if (!image) return;
    setUploading(true);
    setImageError("");
    try {
      const body = new FormData();
      body.append("image", image);
      const response = await axios.put(`${BASE}/worker/me/image`, body, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setForm((current) => ({ ...current, profileImage: response.data.imageUrl }));
      showToast("success", "Profile image uploaded.");
    } catch (err) {
      if (err.response?.status === 401) { onAuthError(); return; }
      setImageError(err.response?.data?.message || "Could not upload the profile image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-700 font-sans uppercase tracking-wide mb-1">{profile ? "Professional profile" : "Profile incomplete"}</p>
          <h2 className="text-xl font-bold text-gray-900 font-serif">{profile ? "Edit your professional profile" : "Set up your professional profile"}</h2>
          <p className="text-sm text-gray-500 font-sans mt-1 max-w-xl">
            Add your services and professional details before clients can discover and book you.
          </p>
        </div>
        <button
          onClick={() => setOpen((value) => !value)}
          className="bg-[#0b1628] text-white px-4 py-2.5 rounded-xl text-sm font-semibold font-sans hover:bg-slate-700 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          {open ? "Close setup" : profile ? "Edit Profile" : "Complete Worker Profile"}
        </button>
      </div>

      {open && (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
          {[
            ["category", "Categories (comma-separated)", "Electrician, Plumbing"],
            ["location", "Service location", "Your service area"],
            ["pricing", "Starting price (Rs.)", "2500", "number"],
            ["skills", "Skills", "Describe your professional skills"],
            ["profession", "Profession", "Electrician"],
            ["experience", "Experience", "3 years"],
            ["serviceCharges", "Service charges (Rs.)", "2500", "number"],
          ].map(([name, label, placeholder, type = "text"]) => (
            <label key={name} className="text-xs font-semibold text-gray-700 font-sans">
              {label}{(name === "location" || name === "skills") && " *"}
              <input
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                required={name === "location" || name === "skills"}
                min={type === "number" ? "0" : undefined}
                className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-normal outline-none focus:border-[#0b1628]"
              />
            </label>
          ))}
          <label className="sm:col-span-2 text-xs font-semibold text-gray-700 font-sans">
            Professional description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Tell clients about your services and experience."
              className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-normal outline-none focus:border-[#0b1628] resize-none"
            />
          </label>
          <div className="sm:col-span-2">
            <p className="text-xs font-semibold text-gray-700 font-sans mb-2">Profile image</p>
            <ProfileImageUpload
              image={form.profileImage}
              name={user.name}
              uploading={uploading}
              error={imageError}
              onSelect={profile ? uploadImage : (file) => { setImageError(""); setImageFile(file); }}
              helperText="Optional · shown to clients on your profile"
            />
          </div>
          <label className="sm:col-span-2 flex items-center gap-2 text-sm text-gray-700 font-sans">
            <input name="availability" type="checkbox" checked={form.availability} onChange={handleChange} />
            Available for bookings
          </label>
          <div className="sm:col-span-2 flex justify-end">
            <button disabled={submitting} className="bg-[#0b1628] text-white px-5 py-2.5 rounded-xl text-sm font-semibold font-sans disabled:opacity-50 transition-all duration-200 shadow-sm hover:shadow-md hover:bg-slate-700">
              {submitting ? "Saving…" : profile ? "Save changes" : "Save professional profile"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

const WorkerProfileSummary = ({ user, profile, onEdit }) => {
  const completionFields = [
    profile.profession, profile.category?.length, profile.skills, profile.location,
    profile.experience, profile.description, profile.profileImage, profile.serviceCharges !== undefined,
  ];
  const completion = Math.round((completionFields.filter(Boolean).length / completionFields.length) * 100);
  const name = profile.userId?.name || user.name;
  const image = profile.profileImage || profile.userId?.image;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0b1628] via-slate-600 to-[#0b1628]" />
      <div className="p-5 flex flex-col sm:flex-row sm:items-start gap-5">
        {image ? <img src={image} alt={name} className="w-20 h-20 rounded-2xl object-cover border border-gray-100" /> : (
          <div className="w-20 h-20 rounded-2xl bg-[#0b1628] text-white flex items-center justify-center text-2xl font-bold font-sans">{name?.[0]?.toUpperCase()}</div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900 font-serif">{name}</h2>
              <p className="text-sm font-semibold text-[#0b1628] font-sans">{profile.profession || "Professional worker"}</p>
              <p className="text-xs text-gray-500 font-sans mt-1">{profile.city || user.city}{profile.location ? ` · ${profile.location}` : ""}</p>
            </div>
            <button onClick={onEdit} className="bg-[#0b1628] text-white px-4 py-2 rounded-xl text-sm font-semibold font-sans hover:bg-slate-700 transition-all duration-200 shadow-sm hover:shadow-md">Edit Profile</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div><p className="text-xs text-gray-400 font-sans">Rating</p><p className="font-bold text-gray-900 font-serif">★ {Number(profile.rating || 0).toFixed(1)}</p></div>
            <div><p className="text-xs text-gray-400 font-sans">Reviews</p><p className="font-bold text-gray-900 font-serif">{profile.numReviews || 0}</p></div>
            <div><p className="text-xs text-gray-400 font-sans">Charges</p><p className="font-bold text-gray-900 font-serif">Rs. {Number(profile.serviceCharges || 0).toLocaleString()}</p></div>
            <div><p className="text-xs text-gray-400 font-sans">Availability</p><p className={`font-bold font-serif ${profile.availability ? "text-emerald-600" : "text-gray-500"}`}>{profile.availability ? "Available" : "Not available"}</p></div>
          </div>
        </div>
      </div>
      <div className="px-5 py-4 border-t border-gray-100 bg-gray-50">
        <div className="flex justify-between text-xs font-semibold font-sans text-gray-600 mb-2"><span>Profile Completion</span><span>{completion}%</span></div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-[#0b1628] rounded-full" style={{ width: `${completion}%` }} /></div>
      </div>
      {(profile.description || profile.skills || profile.category?.length) && <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm font-sans">
        <div className="md:col-span-2"><h3 className="font-bold text-gray-900 mb-1">About</h3><p className="text-gray-600 leading-relaxed">{profile.description || "Add a description to introduce your services."}</p></div>
        <div><h3 className="font-bold text-gray-900 mb-1">Skills & Services</h3><p className="text-gray-600">{profile.skills || "—"}</p><p className="text-gray-500 mt-2">{profile.category?.join(", ") || "No categories added"}</p></div>
      </div>}
    </div>
  );
};

// ── Main ──────────────────────────────────────────────────────────────────────
const WorkerDashboard = ({ user }) => {
  const navigate  = useNavigate();
  const [bookings,  setBookings]  = useState([]);
  const [earnings,  setEarnings]  = useState(null);
  const [loadingB,  setLoadingB]  = useState(true);
  const [loadingE,  setLoadingE]  = useState(true);
  const [toast,     setToast]     = useState(null);
  const [acting,    setActing]    = useState(null);
  const [hasWorkerProfile, setHasWorkerProfile] = useState(null);
  const [workerProfile, setWorkerProfile] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const showToast = (type, msg) => setToast({ type, msg });

  const handleAuthError = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    navigate("/login", { state: { expired: true } });
  }, [navigate]);

  const fetchMyProfile = useCallback(async () => {
    try {
      const response = await axios.get(`${BASE}/worker/me`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setWorkerProfile(response.data.worker);
      setHasWorkerProfile(true);
    } catch (err) {
      if (err.response?.status === 401) { handleAuthError(); return; }
      if (err.response?.status === 404) {
        setWorkerProfile(null);
        setHasWorkerProfile(false);
        return;
      }
      showToast("error", "Failed to load your professional profile.");
    }
  }, [handleAuthError]);

  const fetchBookings = useCallback(async () => {
    setLoadingB(true);
    try {
      const res = await axios.get(`${BASE}/booking/worker/${user._id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setBookings(res.data.bookings || []);
    } catch (err) {
      if (err.response?.status === 401) { handleAuthError(); return; }
      if (err.response?.status === 404) {
        setBookings([]);
        return;
      }
      showToast("error", "Failed to load bookings.");
    } finally {
      setLoadingB(false);
    }
  }, [user._id, handleAuthError]);

  const fetchEarnings = useCallback(async () => {
    setLoadingE(true);
    try {
      const res = await axios.get(`${BASE}/booking/earnings/${user._id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setEarnings(res.data);
    } catch (err) {
      if (err.response?.status === 401) { handleAuthError(); return; }
      // earnings failure is non-critical — just show zeros
      setEarnings({ totalEarning: 0, completedjobs: 0 });
    } finally {
      setLoadingE(false);
    }
  }, [user._id, handleAuthError]);

  useEffect(() => {
    fetchMyProfile();
    fetchBookings();
    fetchEarnings();
  }, [fetchMyProfile, fetchBookings, fetchEarnings]);

  const doAction = async (endpoint, bookingId, successMsg) => {
    setActing(bookingId);
    try {
      await axios.put(`${BASE}/booking/${endpoint}/${bookingId}`, {}, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      showToast("success", successMsg);
      fetchBookings();
      fetchEarnings();
    } catch (err) {
      if (err.response?.status === 401) { handleAuthError(); return; }
      showToast("error", "Action failed. Please try again.");
    } finally {
      setActing(null);
    }
  };

  // Stats
  const total     = bookings.length;
  const pending   = bookings.filter((b) => b.status === "pending").length;
  const accepted  = bookings.filter((b) => b.status === "accepted").length;
  const completed = bookings.filter((b) => b.status === "completed").length;

  const stats = [
    { icon: <Briefcase size={18} />,   label: "Total Requests",  value: total,     color: "navy"    },
    { icon: <Clock size={18} />,       label: "Pending",         value: pending,   color: "amber"   },
    { icon: <CheckCircle size={18} />, label: "Accepted",        value: accepted,  color: "blue"    },
    { icon: <CheckCircle size={18} />, label: "Completed Jobs",  value: completed, color: "emerald" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <AnimatePresence>{toast && <Toast toast={toast} onClose={() => setToast(null)} />}</AnimatePresence>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif">
          Welcome back, {user.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">
          Manage your services, booking requests and earnings.
        </p>
      </div>

      {hasWorkerProfile === false && (
        <WorkerProfileSetup
          user={user}
          profile={null}
          onComplete={() => {
            fetchMyProfile();
            fetchBookings();
            fetchEarnings();
          }}
          onAuthError={handleAuthError}
          showToast={showToast}
        />
      )}

      {hasWorkerProfile === true && workerProfile && (
        <>
          <WorkerProfileSummary user={user} profile={workerProfile} onEdit={() => setEditingProfile(true)} />
          {editingProfile && (
            <WorkerProfileSetup
              user={user}
              profile={workerProfile}
              onComplete={(updatedProfile) => {
                setWorkerProfile(updatedProfile);
                setEditingProfile(false);
              }}
              onAuthError={handleAuthError}
              showToast={showToast}
            />
          )}
        </>
      )}

      {/* Stats */}
      {loadingB ? (
        <StatsSkeleton />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      )}

      {/* Earnings card */}
      {loadingE ? (
        <EarningsSkeleton />
      ) : earnings && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-base font-bold text-gray-900 font-serif flex items-center gap-2">
              <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
              Earnings Overview
            </h2>
          </div>
          <div className="p-5 grid grid-cols-2 gap-4">
            <div className="relative bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200 rounded-2xl p-5 overflow-hidden group hover:shadow-md transition-shadow duration-200">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full -mr-6 -mt-6" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-sm">
                    <DollarSign size={16} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 font-sans uppercase tracking-wide">Total Earned</span>
                </div>
                <p className="text-2xl font-bold text-emerald-800 font-serif">
                  Rs. {Number(earnings.totalEarning || 0).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="relative bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 rounded-2xl p-5 overflow-hidden group hover:shadow-md transition-shadow duration-200">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-6 -mt-6" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center shadow-sm">
                    <TrendingUp size={16} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold text-blue-700 font-sans uppercase tracking-wide">Jobs Done</span>
                </div>
                <p className="text-2xl font-bold text-blue-800 font-serif">
                  {earnings.completedjobs || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking requests */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900 font-serif flex items-center gap-2">
            <span className="w-1 h-4 bg-[#0b1628] rounded-full" />
            Booking Requests
          </h2>
          <span className="text-xs text-gray-400 font-sans">{total} total</span>
        </div>

        {loadingB ? (
          <div className="p-5"><BookingsSkeleton /></div>
        ) : bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
              <Briefcase size={24} className="text-gray-400" />
            </div>
            <h3 className="text-base font-bold text-gray-900 font-serif mb-1">No booking requests yet</h3>
            <p className="text-sm text-gray-500 font-sans">Requests from clients will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {["Client", "Service", "Date", "Price", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 font-sans uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.map((b) => {
                  const clientName = b.clientId?.name || "Client";
                  const dateStr    = b.date ? new Date(b.date).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" }) : "—";
                  const isActing   = acting === b._id;

                  return (
                    <motion.tr
                      key={b._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-gray-50/80 transition-all duration-200 group border-l-2 border-l-transparent hover:border-l-[#0b1628]"
                    >
                      <td className="px-5 py-4">
                        <button
                          onClick={() => {
                            setSelectedClient(b.clientId);
                            setSelectedBooking(b);
                          }}
                          className="text-left group/client hover:bg-blue-50 rounded-lg px-2 py-1 -mx-2 -my-1 transition-colors"
                        >
                          <p className="text-sm font-semibold text-gray-900 font-sans group-hover/client:text-[#0b1628] transition-colors">{clientName}</p>
                          <p className="text-xs text-gray-400 font-sans group-hover/client:text-gray-500 transition-colors">{b.clientId?.email || ""}</p>
                        </button>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-700 font-sans">{b.service || "—"}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600 font-sans">
                          <CalendarDays size={13} className="text-gray-400" />
                          {dateStr}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-900 font-sans">
                        Rs. {Number(b.price || 0).toLocaleString()}
                      </td>
                      <td className="px-5 py-4">
                        <BookingStatusBadge status={b.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          {b.status === "pending" && (
                            <>
                              <ActionBtn
                                variant="accept"
                                disabled={isActing}
                                onClick={() => doAction("accept", b._id, "Booking accepted!")}
                              >
                                Accept
                              </ActionBtn>
                              <ActionBtn
                                variant="cancel"
                                disabled={isActing}
                                onClick={() => doAction("cancel", b._id, "Booking cancelled.")}
                              >
                                Decline
                              </ActionBtn>
                            </>
                          )}
                          {b.status === "accepted" && (
                            <>
                              <ActionBtn
                                variant="complete"
                                disabled={isActing}
                                onClick={() => doAction("complete", b._id, "Job marked as completed!")}
                              >
                                Complete
                              </ActionBtn>
                              <ActionBtn
                                variant="cancel"
                                disabled={isActing}
                                onClick={() => doAction("cancel", b._id, "Booking cancelled.")}
                              >
                                Cancel
                              </ActionBtn>
                            </>
                          )}
                          {b.status === "completed" && (
                            <span className="text-xs text-emerald-600 font-semibold font-sans">Done ✓</span>
                          )}
                          {b.status === "cancelled" && (
                            <span className="text-xs text-gray-400 font-sans">Cancelled</span>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Client Profile Modal */}
      <AnimatePresence>
        {selectedClient && (
          <ClientProfileModal
            client={selectedClient}
            booking={selectedBooking}
            onClose={() => {
              setSelectedClient(null);
              setSelectedBooking(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default WorkerDashboard;
