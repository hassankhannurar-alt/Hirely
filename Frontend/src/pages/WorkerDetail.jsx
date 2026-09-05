import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { AlertCircle, LogIn, Star, MessageSquareText } from "lucide-react";
import { getToken, getUserInfo, isAuthenticated } from "../utils/auth";
import LoginPromptModal from "../components/LoginPromptModal";

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const WorkerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = getUserInfo();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#reviews") {
      setTimeout(() => {
        const reviewsSection = document.getElementById("reviews-section");
        if (reviewsSection) {
          reviewsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 200);
    }
  }, [id]);

  const [worker, setWorker] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isGuest = !isAuthenticated();
  const isWorkerUser = isAuthenticated() && currentUser?.role === "worker";
  const isClientUser = isAuthenticated() && currentUser?.role === "client";

  const fetchWorker = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:7000/worker/${id}`);
      setWorker(res.data.worker);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load worker");
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      setReviewsLoading(true);
      const res = await axios.get(`http://localhost:7000/review/worker/${id}`);
      setReviews(res.data.reviews || []);
    } catch (err) {
      setReviews([]);
      setReviewError(
        err.response?.data?.message || "Unable to load reviews right now.",
      );
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleBookClick = () => {
    if (!isAuthenticated()) {
      setShowModal(true);
    } else {
      navigate(`/booking/${id}`);
    }
  };

  const handleWriteReviewClick = () => {
    if (!isAuthenticated()) {
      setReviewError("Please sign in to leave a review.");
      navigate("/login");
      return;
    }

    if (currentUser?.role !== "client") {
      setReviewError("Only clients can submit reviews for workers.");
      return;
    }
  };

  useEffect(() => {
    fetchWorker();
    fetchReviews();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!isAuthenticated()) {
      setReviewError("Please sign in to leave a review.");
      navigate("/login");
      return;
    }

    if (currentUser?.role !== "client") {
      setReviewError("Only clients can submit reviews for workers.");
      return;
    }

    const selectedRating = Number(reviewForm.rating);
    if (
      !Number.isFinite(selectedRating) ||
      selectedRating < 1 ||
      selectedRating > 5
    ) {
      setReviewError("Please choose a rating from 1 to 5 stars.");
      return;
    }

    try {
      setIsSubmitting(true);
      setReviewError("");
      setReviewSuccess("");

      await axios.post(
        "http://localhost:7000/review/create",
        {
          workerId: id,
          rating: selectedRating,
          comment: reviewForm.comment.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      setReviewForm({ rating: 5, comment: "" });
      setReviewSuccess("Review submitted successfully.");
      await fetchWorker();
      await fetchReviews();
    } catch (err) {
      setReviewError(
        err.response?.data?.message || "Unable to submit your review.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        Loading worker details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-red-600">
        {error}
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        Worker not found.
      </div>
    );
  }

  const averageRating = Number(worker.rating || 0);
  const totalReviews = worker.numReviews || reviews.length || 0;

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-slate-600 hover:text-slate-900 font-medium"
          >
            ← Back to Workers
          </button>

          <button
            onClick={handleBookClick}
            className="bg-slate-900 text-white px-5 py-2 rounded-xl hover:bg-slate-800 transition-colors duration-200"
          >
            {isAuthenticated() ? "Book Now" : "Login to Book"}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 p-6">
          <div className="md:col-span-1">
            <div className="w-full aspect-square rounded-2xl bg-slate-100 flex items-center justify-center text-5xl font-bold text-slate-400 overflow-hidden">
              {worker.profileImage ? (
                <img
                  src={worker.profileImage}
                  alt={worker.profession || "Worker"}
                  className="w-full h-full object-cover"
                />
              ) : (
                "PW"
              )}
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>
                <span className="font-semibold">Profession:</span>{" "}
                {worker.profession || "Professional Worker"}
              </p>
              <p>
                <span className="font-semibold">Location:</span>{" "}
                {worker.location}
              </p>
              <p>
                <span className="font-semibold">City:</span>{" "}
                {worker.city || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Experience:</span>{" "}
                {worker.experience || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Availability:</span>{" "}
                {worker.availability ? "Available" : "Not Available"}
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-3xl font-bold text-slate-900">
                {worker.profession || "Professional Worker"}
              </h1>

              {worker.featured && (
                <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
            </div>

            <p className="text-slate-600 mt-2">{worker.skills}</p>

            <div className="mt-4 flex items-center gap-4 text-sm text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                {averageRating.toFixed(1)}
              </span>
              <span>({totalReviews} reviews)</span>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2">About</h2>
              <p className="text-slate-600 leading-relaxed">
                {worker.description ||
                  "Experienced professional available for service bookings."}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between p-5 rounded-2xl bg-slate-50 border">
              <div>
                <p className="text-sm text-slate-500">Starting from</p>
                <p className="text-2xl font-bold text-slate-900">
                  Rs. {worker.serviceCharges || worker.pricing?.[0] || 0}
                </p>
              </div>

              <button
                onClick={handleBookClick}
                className="bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors duration-200"
              >
                {isAuthenticated() ? "Book Now" : "Login to Book"}
              </button>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-3">Categories</h2>

              <div className="flex flex-wrap gap-2">
                {worker.category?.map((cat, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.section
        id="reviews-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto mt-8 grid lg:grid-cols-[1.4fr_0.9fr] gap-6"
      >
        <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                Reviews & Ratings
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mt-2">
                {averageRating.toFixed(1)} average rating
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-amber-700 text-sm font-semibold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              {totalReviews} reviews
            </div>
          </div>

          <div className="mb-6 flex items-center gap-2 text-slate-600">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-5 h-5 ${
                  star <= Math.round(averageRating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-300"
                }`}
              />
            ))}
          </div>

          {reviewsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-200 p-4"
                >
                  <div className="h-4 w-24 bg-slate-200 rounded mb-3" />
                  <div className="h-3 w-full bg-slate-200 rounded mb-2" />
                  <div className="h-3 w-5/6 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-12 px-4 text-center">
              <MessageSquareText className="w-10 h-10 text-slate-400 mb-3" />
              <h3 className="text-lg font-semibold text-slate-800">
                No reviews yet
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                This worker has not received a review yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => {
                const client = review.clientId || {};
                return (
                  <div
                    key={review._id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 hover:shadow-sm transition-all duration-200"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        {client.image ? (
                          <img
                            src={client.image}
                            alt={client.name || "Customer"}
                            className="w-11 h-11 rounded-full object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-semibold text-sm">
                            {(client.name || "A").charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div>
                            <p className="font-semibold text-slate-800">
                              {client.name || "Anonymous Client"}
                            </p>
                            <p className="text-xs text-slate-500">
                              {formatDate(review.createdAt)}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 text-amber-400">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= Number(review.rating)
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                          {review.comment || "No comment provided."}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="text-xl font-bold text-slate-900">Write a Review</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {isAuthenticated() ? currentUser.role : "Guest"}
            </span>
          </div>

          {!isAuthenticated() && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">
                    Please sign in to leave a review.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white text-sm font-medium hover:bg-slate-700"
                  >
                    <LogIn className="w-4 h-4" />
                    Login
                  </button>
                </div>
              </div>
            </div>
          )}

          {isAuthenticated() && isWorkerUser && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Workers cannot submit reviews for other workers.
            </div>
          )}

          {isAuthenticated() && isClientUser && (
            <form onSubmit={handleSubmitReview} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setReviewForm((prev) => ({ ...prev, rating: star }))
                      }
                      className="focus:outline-none"
                      aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    >
                      <Star
                        className={`w-8 h-8 transition-all duration-200 ${
                          star <= reviewForm.rating
                            ? "fill-amber-400 text-amber-400 drop-shadow-sm"
                            : "text-slate-300 hover:text-amber-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Comment
                </label>
                <textarea
                  name="comment"
                  value={reviewForm.comment}
                  onChange={(e) =>
                    setReviewForm((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  rows="5"
                  className="w-full border border-slate-200 rounded-2xl p-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-200 resize-none"
                  placeholder="Share your experience with this worker..."
                />
              </div>

              {reviewError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {reviewError}
                </div>
              )}

              {reviewSuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  {reviewSuccess}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white font-medium hover:bg-slate-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}

          {isAuthenticated() && !isClientUser && !isWorkerUser && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Review submission is available only for client accounts.
            </div>
          )}
        </div>
      </motion.section>

      {showModal && <LoginPromptModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default WorkerDetail;
