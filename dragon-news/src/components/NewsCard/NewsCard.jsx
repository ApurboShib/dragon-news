import React, { useEffect, useMemo, useState } from "react";

const formatDate = (iso) => {
  if (!iso) return "N/A";
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(d);
  } catch {
    return "N/A";
  }
};

const EyeIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7Zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
  </svg>
);

const BookmarkIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M6 2a2 2 0 0 0-2 2v18l8-4 8 4V4a2 2 0 0 0-2-2H6Z" />
  </svg>
);

const ShareIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18 8a3 3 0 1 0-2.816-4h-.002l-7.62 4.36A3.001 3.001 0 0 0 5 11a3 3 0 0 0 2.56 2.967l7.624 4.364A3 3 0 1 0 16 16a3 3 0 0 0-.256.033L8.12 11.67A2.99 2.99 0 0 0 8 11c0-.233.028-.459.08-.676l7.664-4.39c.083.042.171.077.262.104A3 3 0 0 0 18 8Zm0 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM6 13a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm12-10a2 2 0 1 1-.001 4.001A2 2 0 0 1 18 3Z" />
  </svg>
);

const Star = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-base-300"}`}
    fill="currentColor"
  >
    <path d="M12 .587l3.668 7.431 8.2 1.19-5.934 5.788 1.402 8.168L12 18.896l-7.336 3.868 1.402-8.168L.132 9.208l8.2-1.19L12 .587z" />
  </svg>
);

const NewsCard = ({ news }) => {
  const [expanded, setExpanded] = useState(false);

  const {
    title = "Untitled",
    image_url,
    thumbnail_url,
    details = "",
    author = {},
    rating = {},
    total_view = 0,
    tags = [],
    others = {},
  } = news || {};

  const cover = image_url || thumbnail_url;
  const authorName = author?.name || "Unknown";
  const authorImg = author?.img;
  const dateText = formatDate(author?.published_date);
  const ratingNumber = Number(rating?.number || 0);

  const readingTime = useMemo(() => {
    const words = details?.split(/\s+/).filter(Boolean).length || 0;
    return Math.max(1, Math.round(words / 200));
  }, [details]);

  const shortText = useMemo(() => {
    if (!details) return "";
    const limit = 220;
    if (details.length <= limit) return details;
    return details.slice(0, limit) + "…";
  }, [details]);

  // Reset expanded when we receive a different news item (e.g., category change)
  useEffect(() => {
    setExpanded(false);
  }, [news?.id]);

  return (
    <article className="card bg-base-100 border border-base-300 rounded-xl shadow-sm hover:shadow-md transition-shadow mb-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-base-300">
              {authorImg ? (
                <img src={authorImg} alt={authorName} />
              ) : (
                <div className="w-full h-full bg-base-300 flex items-center justify-center text-xs text-base-content/60">
                  {authorName?.[0]?.toUpperCase() || "?"}
                </div>
              )}
            </div>
          </div>
          <div>
            <p className="font-semibold text-sm text-base-content">
              {authorName}
            </p>
            <p className="text-xs text-base-content/60">{dateText}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="btn btn-ghost btn-sm tooltip"
            data-tip="Bookmark"
            aria-label="Bookmark"
          >
            <BookmarkIcon />
          </button>
          <button
            className="btn btn-ghost btn-sm tooltip"
            data-tip="Share"
            aria-label="Share"
          >
            <ShareIcon />
          </button>
        </div>
      </div>

      {/* Title */}
      <h3 className="px-5 mt-3 text-lg md:text-xl font-bold leading-snug text-base-content">
        {title}
      </h3>

      {/* Media */}
      {cover && (
        <figure className="px-5 mt-3">
          <img
            src={cover}
            alt={title}
            className="w-full h-56 md:h-64 object-cover rounded-lg"
            loading="lazy"
          />
        </figure>
      )}

      {/* Content */}
      <div className="px-5 py-4">
        <div className="text-sm md:text-base text-base-content/80 leading-relaxed">
          {expanded ? details : shortText}
        </div>
        {details && details.length > shortText.length && (
          <button
            className="btn btn-link btn-sm px-0 mt-1 text-secondary"
            onClick={() => setExpanded((s) => !s)}
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}

        {/* Tags & meta */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {Array.isArray(tags) &&
            tags.slice(0, 4).map((t) => (
              <span key={t} className="badge badge-ghost text-xs">
                #{t}
              </span>
            ))}
          {others?.is_trending && (
            <span className="badge badge-secondary text-xs">Trending</span>
          )}
          {others?.is_today_pick && (
            <span className="badge badge-primary text-xs">Today’s pick</span>
          )}
          <span className="ml-auto text-xs text-base-content/60">
            {readingTime} min read
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-base-300 flex items-center justify-between">
        <div
          className="flex items-center gap-1"
          aria-label={`Rating ${ratingNumber} out of 5`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} filled={i < ratingNumber} />
          ))}
          <span className="ml-2 text-sm text-base-content/70">
            {ratingNumber.toFixed(0)}
            {rating?.badge ? ` • ${rating.badge}` : ""}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-base-content/70">
          <EyeIcon />
          <span>{total_view?.toLocaleString?.() || total_view}</span>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
