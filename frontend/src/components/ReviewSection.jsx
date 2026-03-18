import React, { useState, useEffect, useCallback } from 'react';
import { Star, Send, Trash2, MessageSquare, ThumbsUp, Award } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import toast from 'react-hot-toast';

/* ─── Star display (read-only) ─── */
const StarDisplay = ({ rating, size = 'sm', interactive = false, onRate }) => {
  const [hovered, setHovered] = useState(0);
  const active = hovered || rating;
  const sz = size === 'lg' ? 'w-8 h-8' : size === 'md' ? 'w-6 h-6' : 'w-4 h-4';

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <Star
          key={s}
          className={`${sz} transition-all duration-150 ${
            s <= active
              ? 'text-amber-400 fill-amber-400'
              : 'text-slate-200 fill-slate-100'
          } ${interactive ? 'cursor-pointer hover:scale-110' : ''}`}
          onClick={() => interactive && onRate?.(s)}
          onMouseEnter={() => interactive && setHovered(s)}
          onMouseLeave={() => interactive && setHovered(0)}
        />
      ))}
    </div>
  );
};

/* ─── Avatar initials ─── */
const Avatar = ({ name, size = 10 }) => {
  const colors = [
    'bg-indigo-500', 'bg-violet-500', 'bg-pink-500',
    'bg-amber-500',  'bg-emerald-500','bg-sky-500',
  ];
  const color = colors[(name?.charCodeAt(0) || 0) % colors.length];
  return (
    <div className={`w-${size} h-${size} rounded-2xl ${color} flex items-center justify-center text-white font-black text-sm shrink-0 shadow-sm`}>
      {name?.charAt(0)?.toUpperCase() || '?'}
    </div>
  );
};

/* ─── Time ago ─── */
const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'Just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  return new Date(dateStr).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' });
};

/* ─── Rating distribution bar ─── */
const RatingBar = ({ label, count, total }) => {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-black text-slate-400 w-4 shrink-0">{label}</span>
      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#f59e0b,#fbbf24)' }}
        />
      </div>
      <span className="text-xs font-black text-slate-400 w-8 text-right shrink-0">{count}</span>
    </div>
  );
};

/* ══════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════ */
const ReviewSection = ({ courseId, isEnrolled }) => {
  const { user } = useAuthStore();
  const [reviews, setReviews]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating]         = useState(5);
  const [comment, setComment]       = useState('');
  const [showAll, setShowAll]       = useState(false);
  const [deleting, setDeleting]     = useState(null);

  const myReview = reviews.find(r => String(r.user_id) === String(user?.id || user?._id));

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/reviews/${courseId}`);
      setReviews(Array.isArray(data) ? data : []);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  /* Rating stats */
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const dist = [5, 4, 3, 2, 1].map(n => ({
    label: n,
    count: reviews.filter(r => r.rating === n).length,
  }));

  /* Submit review */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) { toast.error('Please write a comment.'); return; }
    setSubmitting(true);
    try {
      await api.post(`/reviews/${courseId}`, { rating, comment });
      toast.success('Review submitted! Thank you 🎉');
      setComment('');
      setRating(5);
      await fetchReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  /* Delete review */
  const handleDelete = async (reviewId) => {
    setDeleting(reviewId);
    try {
      await api.delete(`/reviews/${reviewId}`);
      toast.success('Review removed.');
      await fetchReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete review.');
    } finally {
      setDeleting(null);
    }
  };

  const visible = showAll ? reviews : reviews.slice(0, 4);

  return (
    <section className="space-y-8">

      {/* ── Section header ── */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Student Reviews
          </h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">
            {reviews.length} verified {reviews.length === 1 ? 'review' : 'reviews'}
          </p>
        </div>
        {reviews.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-4xl font-black text-slate-900 tracking-tight">{avgRating}</span>
            <div>
              <StarDisplay rating={Math.round(Number(avgRating))} size="sm" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Overall</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Rating breakdown + write form ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Rating distribution */}
        {reviews.length > 0 && (
          <div className="bg-white rounded-[2rem] border border-slate-100 p-7 space-y-3 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Rating Breakdown</p>
            {dist.map(({ label, count }) => (
              <RatingBar key={label} label={label} count={count} total={reviews.length} />
            ))}
          </div>
        )}

        {/* Write / Edit review form */}
        {user && isEnrolled ? (
          <div className="bg-white rounded-[2rem] border border-slate-100 p-7 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
              {myReview ? 'Edit Your Review' : 'Write a Review'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Star picker */}
              <div>
                <label className="text-xs font-black text-slate-600 mb-2 block">Your Rating</label>
                <StarDisplay rating={rating} size="lg" interactive onRate={setRating} />
                <p className="text-[10px] font-semibold text-slate-400 mt-1.5">
                  {['','Poor','Fair','Good','Very Good','Excellent'][rating]}
                </p>
              </div>

              {/* Comment */}
              <div>
                <label className="text-xs font-black text-slate-600 mb-2 block">Your Comment</label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder={myReview ? myReview.comment : 'Share your experience with this course…'}
                  maxLength={800}
                  className="w-full border-2 border-slate-100 focus:border-indigo-400 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 placeholder:text-slate-300 outline-none resize-none transition-all duration-200 bg-white"
                />
                <p className="text-[10px] text-slate-300 font-semibold text-right mt-1">{comment.length}/800</p>
              </div>

              <button
                type="submit"
                disabled={submitting || !comment.trim()}
                className="w-full h-12 rounded-2xl font-black text-white text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', boxShadow: '0 8px 20px -4px rgba(79,70,229,0.35)' }}
              >
                {submitting ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting…</>
                ) : (
                  <><Send className="w-4 h-4" /> {myReview ? 'Update Review' : 'Submit Review'}</>
                )}
              </button>
            </form>
          </div>
        ) : user && !isEnrolled ? (
          <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-7 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <Award className="w-7 h-7 text-indigo-400" />
            </div>
            <p className="font-black text-slate-700 text-sm">Enroll to leave a review</p>
            <p className="text-slate-400 text-xs font-medium">Only students who have enrolled in this course can write a review.</p>
          </div>
        ) : !user ? (
          <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-7 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-indigo-400" />
            </div>
            <p className="font-black text-slate-700 text-sm">Login to leave a review</p>
            <p className="text-slate-400 text-xs font-medium">Sign in and enroll in this course to share your feedback.</p>
          </div>
        ) : null}
      </div>

      {/* ── Review cards ── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1,2,3,4].map(i => (
            <div key={i} className="bg-white rounded-[2rem] border border-slate-100 p-6 animate-pulse">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-slate-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-slate-100 rounded-full w-32" />
                  <div className="h-2 bg-slate-100 rounded-full w-20" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-2.5 bg-slate-100 rounded-full w-full" />
                <div className="h-2.5 bg-slate-100 rounded-full w-4/5" />
                <div className="h-2.5 bg-slate-100 rounded-full w-3/5" />
              </div>
            </div>
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-slate-100 p-14 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-5">
            <MessageSquare className="w-8 h-8 text-slate-200" />
          </div>
          <h3 className="font-black text-slate-700 text-lg mb-2">No reviews yet</h3>
          <p className="text-slate-400 font-medium text-sm">Be the first to share your experience with this course!</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visible.map((review, idx) => {
              const isOwn    = String(review.user_id) === String(user?.id || user?._id);
              const isAdmin  = user?.role === 'admin';
              const canDelete = isOwn || isAdmin;

              return (
                <div
                  key={review.id}
                  className="group bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-lg hover:shadow-indigo-50/50 hover:-translate-y-0.5 transition-all duration-300"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={review.user_name} size={10} />
                      <div>
                        <p className="font-black text-slate-800 text-sm leading-tight flex items-center gap-2">
                          {review.user_name}
                          {isOwn && (
                            <span className="text-[9px] font-black bg-indigo-50 text-indigo-500 px-2 py-0.5 rounded-full uppercase tracking-wider">You</span>
                          )}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{timeAgo(review.created_at)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <StarDisplay rating={review.rating} size="sm" />
                      {canDelete && (
                        <button
                          onClick={() => handleDelete(review.id)}
                          disabled={deleting === review.id}
                          className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-xl bg-rose-50 text-rose-400 hover:bg-rose-100 flex items-center justify-center transition-all duration-200 disabled:opacity-50"
                          title="Delete review"
                        >
                          {deleting === review.id
                            ? <span className="w-3.5 h-3.5 border border-rose-300 border-t-rose-500 rounded-full animate-spin" />
                            : <Trash2 className="w-3.5 h-3.5" />
                          }
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Rating pill */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider"
                      style={{
                        background: review.rating >= 4 ? '#f0fdf4' : review.rating === 3 ? '#fefce8' : '#fff1f2',
                        color: review.rating >= 4 ? '#16a34a' : review.rating === 3 ? '#ca8a04' : '#e11d48'
                      }}>
                      {['','Poor','Fair','Good','Very Good','Excellent'][review.rating]}
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="text-slate-600 text-sm font-medium leading-relaxed line-clamp-4">
                    {review.comment}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Show more / less */}
          {reviews.length > 4 && (
            <div className="text-center">
              <button
                onClick={() => setShowAll(p => !p)}
                className="px-8 py-3 rounded-2xl border-2 border-slate-100 font-black text-slate-600 text-sm hover:border-indigo-200 hover:text-indigo-600 transition-all duration-200 hover:-translate-y-0.5"
              >
                {showAll
                  ? `Show Less`
                  : `Show All ${reviews.length} Reviews`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default ReviewSection;
