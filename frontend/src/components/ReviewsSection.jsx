// Masonry 3-column poster-wall social proof section styled in Midnight Ink, Alabaster Silk, and Royal Peacock Teal.
import { Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { api, getErrorMessage } from '../api/client';
import ScrollReveal from './ScrollReveal';
import ScrollItem from './ScrollItem';

const ROTATION_CLASSES = ['lg:rotate-1', 'lg:-rotate-1', 'lg:rotate-2', 'lg:-rotate-2'];

export default function ReviewsSection({ reviews, loading }) {
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [serviceName, setServiceName] = useState('Custom Saree Blouses');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const safeReviews = reviews || [];

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', text: '' });
    try {
      const { data } = await api.post('/reviews', {
        customerName,
        serviceName,
        rating,
        comment,
        website,
      });
      setFeedback({
        type: 'success',
        text: data?.message || 'Thank you. Your note is awaiting review.',
      });
      setCustomerName('');
      setComment('');
      setRating(5);
    } catch (err) {
      setFeedback({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollReveal
      as="section"
      id="reviews"
      className="py-20 sm:py-28 px-5 sm:px-8 border-b-2 border-[#F0A87A] bg-[#3F1D38] text-[#FBF3E8]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <ScrollItem as="div" depth={38} tilt="left" className="space-y-3">
          <span className="inline-block bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">
            04 // CLIENT NOTES WALL
          </span>
          <h2 className="font-display text-5xl sm:text-7xl uppercase text-[#FBF3E8] tracking-tighter leading-[0.85] mt-3">
            AFTER THE FINAL FITTING
          </h2>
        </ScrollItem>

        <ScrollItem as="div" delay={0.16} depth={28} tilt="right" className="self-start sm:self-auto">
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="text-xs font-bold uppercase tracking-widest text-[#FBF3E8] border-2 border-[#FBF3E8] bg-[#F0A87A] px-5 py-3 hover:bg-[#FBF3E8] hover:text-[#3F1D38] transition-colors cursor-pointer self-start sm:self-auto"
        >
          {showForm ? 'CLOSE REVIEW FORM' : 'POST A CLIENT NOTE'}
        </button>
        </ScrollItem>
      </div>

      {loading && (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-44 bg-[#FBF3E8]/10 animate-pulse break-inside-avoid" />
          ))}
        </div>
      )}

      {!loading && safeReviews.length === 0 && (
        <p className="text-xs uppercase tracking-widest text-[#FBF3E8]/70 py-8">
          Client notes will appear here once fittings are completed and approved.
        </p>
      )}

      {!loading && safeReviews.length > 0 && (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {safeReviews.map((review, idx) => {
            const isTealPoster = idx % 2 === 1;
            const rotateClass = ROTATION_CLASSES[idx % ROTATION_CLASSES.length];

            return (
              <ScrollItem
                as="article"
                key={review._id || review.customerName + idx}
                delay={(idx % 3) * 0.12}
                duration={1}
                depth={112}
                tilt={idx % 2 === 0 ? 'left' : 'right'}
                className={`break-inside-avoid p-6 sm:p-7 transition-transform duration-300 hover:rotate-0 border-2 ${rotateClass} ${
                  isTealPoster
                    ? 'bg-[#F0A87A] text-[#FBF3E8] border-[#FBF3E8]/35'
                    : 'bg-[#FBF3E8] text-[#3F1D38] border-[#F0A87A]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 ${
                      isTealPoster
                        ? 'bg-[#3F1D38] text-[#FBF3E8]'
                        : 'bg-[#F0A87A] text-[#FBF3E8]'
                    }`}
                  >
                    NOTE #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label={`Rated ${review.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          isTealPoster
                            ? starIdx < review.rating
                              ? 'fill-[#FBF3E8] text-[#FBF3E8]'
                              : 'text-[#FBF3E8]/30'
                            : starIdx < review.rating
                              ? 'fill-[#3F1D38] text-[#3F1D38]'
                              : 'text-[#3F1D38]/25'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <ScrollItem
                  as="blockquote"
                  delay={(idx % 3) * 0.12 + 0.16}
                  duration={0.72}
                  depth={24}
                  tilt="none"
                  className={`text-sm leading-relaxed tracking-wide font-mono ${
                    isTealPoster ? 'text-[#FBF3E8]' : 'text-[#3F1D38]'
                  }`}
                >
                  &ldquo;{review.comment}&rdquo;
                </ScrollItem>

                <footer
                  className={`mt-6 pt-4 border-t flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest ${
                    isTealPoster ? 'border-[#FBF3E8]/25' : 'border-[#3F1D38]/20'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2 font-bold ${
                      isTealPoster ? 'text-[#FBF3E8]' : 'text-[#3F1D38]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isTealPoster ? 'bg-[#FBF3E8]' : 'bg-[#F0A87A]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{review.customerName}</span>
                  </span>
                  <span
                    className={`truncate max-w-[140px] ${
                      isTealPoster ? 'text-[#FBF3E8]/80' : 'text-[#3F1D38]/75'
                    }`}
                  >
                    {review.serviceName}
                  </span>
                </footer>
              </ScrollItem>
            );
          })}
        </div>
      )}

      <AnimatePresence initial={false}>
      {showForm && (
        <motion.form
          initial={{ opacity: 0, y: 36, rotateX: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, rotateX: -8, scale: 0.98 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1000, transformOrigin: 'top center' }}
          onSubmit={handleSubmit}
          className="mt-12 bg-[#FBF3E8] text-[#3F1D38] border-2 border-[#F0A87A] p-7 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl"
        >
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="review-website">Website</label>
            <input
              id="review-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="review-name"
              className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
            >
              Your Name
            </label>
            <input
              id="review-name"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
            />
          </div>

          <div>
            <label
              htmlFor="review-service"
              className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2"
            >
              Garment or Service
            </label>
            <input
              id="review-service"
              type="text"
              maxLength={100}
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
            />
          </div>

          <div className="sm:col-span-2">
            <span className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38] mb-2">
              Rating
            </span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
                  className={`w-10 h-10 inline-flex items-center justify-center border-2 border-[#3F1D38] transition-colors cursor-pointer ${
                    rating >= value ? 'bg-[#F0A87A] text-[#FBF3E8]' : 'bg-[#FBF3E8] text-[#3F1D38]/35'
                  }`}
                >
                  <Star className={`w-4 h-4 ${rating >= value ? 'fill-[#FBF3E8]' : ''}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-baseline justify-between mb-2">
              <label
                htmlFor="review-comment"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#3F1D38]"
              >
                Your Note
              </label>
              <span className="text-[11px] text-[#3F1D38]/60 tabular-nums">
                {comment.length} / 600
              </span>
            </div>
            <textarea
              id="review-comment"
              required
              minLength={10}
              maxLength={600}
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share how your garment felt during your fitting..."
              className="w-full px-4 py-2.5 bg-[#FBF3E8] border-2 border-[#3F1D38] text-sm text-[#3F1D38] focus:outline-none focus:border-[#F0A87A]"
            />
          </div>

          {feedback.text && (
            <p
              className={`sm:col-span-2 text-xs font-bold uppercase tracking-widest px-3 py-2 ${
                feedback.type === 'error'
                  ? 'bg-[#3F1D38] text-[#FBF3E8]'
                  : 'bg-[#F0A87A] text-[#FBF3E8]'
              }`}
              role="status"
            >
              {feedback.text}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3.5 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'POSTING NOTE...' : 'SUBMIT REVIEW'}
            </button>
          </div>
        </motion.form>
      )}
      </AnimatePresence>
    </ScrollReveal>
  );
}
