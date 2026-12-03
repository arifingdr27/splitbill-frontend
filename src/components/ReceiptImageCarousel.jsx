import React, { useEffect, useState } from 'react';

/**
 * Shows uploaded receipt photo(s). Carousel controls appear when images.length > 1.
 */
function ReceiptImageCarousel({
  images = [],
  alt = '',
  enlargeLabel = 'Enlarge',
  prevLabel = 'Previous',
  nextLabel = 'Next',
  photoOfLabel,
  onEnlarge,
  imgClassName = 'w-full h-auto object-cover',
  className = '',
}) {
  const list = (Array.isArray(images) ? images : []).filter(Boolean);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex((prev) => {
      if (list.length === 0) return 0;
      return Math.min(prev, list.length - 1);
    });
  }, [list.length]);

  if (list.length === 0) return null;

  const safeIndex = Math.min(index, list.length - 1);
  const current = list[safeIndex];
  const multi = list.length > 1;

  const go = (delta) => {
    setIndex((prev) => {
      const next = prev + delta;
      if (next < 0) return list.length - 1;
      if (next >= list.length) return 0;
      return next;
    });
  };

  return (
    <div className={`relative overflow-hidden rounded-md ${className}`}>
      <button
        type="button"
        onClick={() => onEnlarge?.(current)}
        className="block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        aria-label={enlargeLabel}
      >
        <img src={current} alt={alt} className={imgClassName} />
      </button>

      {multi && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
            aria-label={prevLabel}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
            aria-label={nextLabel}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div className="pointer-events-none absolute bottom-2 left-0 right-0 flex flex-col items-center gap-1.5">
            {photoOfLabel && (
              <span className="rounded-full bg-black/55 px-2 py-0.5 text-xs font-medium text-white">
                {photoOfLabel(safeIndex + 1, list.length)}
              </span>
            )}
            <div className="pointer-events-auto flex items-center gap-1.5">
              {list.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition ${
                    i === safeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                  aria-label={photoOfLabel ? photoOfLabel(i + 1, list.length) : `${i + 1}`}
                  aria-current={i === safeIndex}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ReceiptImageCarousel;
