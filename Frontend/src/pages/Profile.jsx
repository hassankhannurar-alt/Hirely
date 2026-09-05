import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Briefcase, ChevronLeft, Mail, MapPin, Phone, Star, User } from "lucide-react";
import { getToken, getUserInfo, isAuthenticated } from "../utils/auth";
import ProfileImageUpload from "../components/ProfileImageUpload";

const BASE = "http://localhost:7000";

const Detail = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-xl bg-gray-50 px-4 py-3">
    <span className="text-gray-400 mt-0.5">{icon}</span>
    <div className="min-w-0"><p className="text-xs text-gray-400 font-sans">{label}</p><p className="text-sm font-semibold text-gray-800 font-sans break-words">{value || "Not added"}</p></div>
  </div>
);

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) { navigate("/login", { replace: true }); return; }
    const info = getUserInfo();
    setUser(info);
    if (info?.role !== "worker") { setLoading(false); return; }
    axios.get(`${BASE}/worker/me`, { headers: { Authorization: `Bearer ${getToken()}` } })
      .then((response) => setWorker(response.data.worker))
      .catch((error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("userInfo");
          navigate("/login", { replace: true, state: { expired: true } });
        }
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (!user) return null;
  const isWorker = user.role === "worker";
  const displayUser = worker?.userId || user;
  const image = worker?.profileImage || displayUser?.image;
  const initials = displayUser?.name?.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase() || "U";

  const uploadImage = async (imageFile) => {
    if (!imageFile) return;
    setUploading(true);
    setImageError("");
    try {
      const body = new FormData();
      body.append("image", imageFile);
      const response = isWorker
        ? await axios.put(`${BASE}/worker/me/image`, body, { headers: { Authorization: `Bearer ${getToken()}` } })
        : await axios.post(`${BASE}/profile/upload-image`, body, { headers: { Authorization: `Bearer ${getToken()}` } });
      if (isWorker) {
        setWorker((current) => ({ ...current, profileImage: response.data.imageUrl }));
      } else {
        const updatedUser = { ...user, image: response.data.imageUrl };
        setUser(updatedUser);
        localStorage.setItem("userInfo", JSON.stringify(updatedUser));
      }
    } catch (error) {
      setImageError(error.response?.data?.message || "Could not upload your image. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-gray-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => navigate("/dashboard")} className="inline-flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-[#0b1628] mb-5"><ChevronLeft size={17} /> Back to Dashboard</button>
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-24 bg-[#0b1628]" />
          <div className="px-5 sm:px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12">
              {(!isWorker || worker) ? (
                <ProfileImageUpload
                  image={image}
                  name={displayUser.name}
                  uploading={uploading}
                  error={imageError}
                  size="lg"
                  onSelect={uploadImage}
                  helperText="JPG or PNG · up to 5 MB"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl border-4 border-white shadow-sm bg-slate-700 text-white flex items-center justify-center text-2xl font-bold">{initials}</div>
              )}
              {isWorker && worker && <button onClick={() => navigate("/dashboard")} className="bg-[#0b1628] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700">Edit Professional Profile</button>}
            </div>
            <div className="mt-4"><p className="text-xs uppercase tracking-wider font-semibold text-gray-400">{isWorker ? "Worker account" : "Client account"}</p><h1 className="text-2xl font-bold font-serif text-gray-900 mt-1">{displayUser.name}</h1>{isWorker && <p className="text-sm font-semibold text-[#0b1628] mt-1">{worker?.profession || "Professional profile not completed"}</p>}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6"><Detail icon={<Mail size={16} />} label="Email" value={displayUser.email} /><Detail icon={<Phone size={16} />} label="Phone" value={displayUser.phone} /><Detail icon={<MapPin size={16} />} label="City" value={displayUser.city} /></div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6"><h2 className="text-lg font-bold font-serif text-gray-900 mb-3">{isWorker ? "About" : "Profile information"}</h2><p className="text-sm text-gray-600 leading-relaxed">{worker?.description || displayUser.bio || "No description added yet."}</p>{isWorker && !loading && !worker && <button onClick={() => navigate("/dashboard")} className="mt-5 bg-[#0b1628] text-white px-4 py-2.5 rounded-xl text-sm font-semibold">Complete Professional Profile</button>}</div>
          {isWorker && worker && <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6"><h2 className="text-lg font-bold font-serif text-gray-900 mb-4">Professional details</h2><div className="space-y-3 text-sm"><Detail icon={<Briefcase size={16} />} label="Skills" value={worker.skills} /><Detail icon={<MapPin size={16} />} label="Service location" value={worker.location} /><Detail icon={<Star size={16} />} label="Rating" value={`${Number(worker.rating || 0).toFixed(1)} · ${worker.numReviews || 0} reviews`} /><Detail icon={<User size={16} />} label="Availability" value={worker.availability ? "Available" : "Not available"} /></div></div>}
        </section>
        {isWorker && worker && <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 mt-5"><h2 className="text-lg font-bold font-serif text-gray-900 mb-3">Services & pricing</h2><div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm"><div><p className="text-gray-400">Categories</p><p className="font-semibold text-gray-800 mt-1">{worker.category?.join(", ") || "Not added"}</p></div><div><p className="text-gray-400">Starting price</p><p className="font-semibold text-gray-800 mt-1">Rs. {Number(worker.pricing?.[0] || 0).toLocaleString()}</p></div><div><p className="text-gray-400">Service charges</p><p className="font-semibold text-gray-800 mt-1">Rs. {Number(worker.serviceCharges || 0).toLocaleString()}</p></div></div></section>}
      </div>
    </main>
  );
};

export default Profile;
