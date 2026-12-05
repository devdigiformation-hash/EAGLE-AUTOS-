import React, { useRef, useEffect, useState, useCallback } from 'react';

/**
 * Visibility-aware automatic HTML5 video player.
 * - Independent of scroll speed, direction, or stop position.
 * - Enters viewport (>= 35% visible or >= 50% viewport height) -> starts from 0s at 1.0x natural speed.
 * - Remains visible -> plays uninterrupted and holds final frame when ended.
 * - Leaves viewport (<= 10% visible) -> pauses and resets to 0s for next entry.
 * - Re-enters viewport -> restarts automatically from 0s.
 * - Respects prefers-reduced-motion and handles playback errors gracefully.
 */
export default function AutoPlayVideo({
  src,
  poster,
  isHero = false,
  ariaLabel = 'Workshop service video',
  className = '',
  objectPosition = 'object-center',
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const isInViewRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const hasInitialCheckRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  const startFromBeginning = useCallback(() => {
    const video = videoRef.current;
    if (!video || reducedMotionRef.current || hasError) return;

    hasCompletedRef.current = false;
    video.muted = true;
    video.defaultMuted = true;
    video.playbackRate = 1.0;

    // On initial Hero mount, if native autoPlay already started near frame 0, don't seek backwards
    const isInitialHeroPlaying =
      isHero && !hasInitialCheckRef.current && !video.paused && video.currentTime < 0.5;
    hasInitialCheckRef.current = true;

    if (isInitialHeroPlaying) {
      return;
    }

    try {
      if (video.readyState >= 1 && video.currentTime !== 0) {
        video.currentTime = 0;
      }
    } catch {
      // Ignore seek before metadata is available
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          // Guard against fast scrolling past the section before play() resolved
          if (!isInViewRef.current) {
            video.pause();
            try {
              if (video.readyState >= 1) {
                video.currentTime = 0;
              }
            } catch {
              // Ignore
            }
          }
        })
        .catch((err) => {
          // AbortError is normal when fast scrolling pauses a pending play()
          if (err && err.name !== 'AbortError' && err.name !== 'NotAllowedError') {
            console.warn('Video playback notice:', err.message);
          }
        });
    }
  }, [hasError, isHero]);

  const pauseAndReset = useCallback(() => {
    const video = videoRef.current;
    hasCompletedRef.current = false;

    if (!video) return;
    if (!video.paused) {
      video.pause();
    }
    try {
      if (video.readyState >= 1 && video.currentTime !== 0) {
        video.currentTime = 0;
      }
    } catch {
      // Ignore seek before metadata is available
    }
  }, []);

  // Enforce muted & inline DOM properties for iOS Safari / Android Chrome autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.playbackRate = 1.0;

    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mq.matches;
      if (mq.matches && !video.paused) {
        video.pause();
      }
      const handleMotionPref = (e) => {
        reducedMotionRef.current = e.matches;
        if (e.matches && videoRef.current) {
          videoRef.current.pause();
        } else if (!e.matches && isInViewRef.current && !hasCompletedRef.current) {
          startFromBeginning();
        }
      };
      mq.addEventListener?.('change', handleMotionPref);
      return () => mq.removeEventListener?.('change', handleMotionPref);
    }
  }, [startFromBeginning]);

  // Natural completion holds final frame; media errors fall back cleanly to poster
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      hasCompletedRef.current = true;
    };

    const handleLoadedMetadata = () => {
      if (!isInViewRef.current && (!video.paused || video.currentTime > 0)) {
        pauseAndReset();
      }
    };

    const handleError = () => {
      setHasError(true);
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('error', handleError);
    };
  }, [pauseAndReset]);

  // IntersectionObserver with hysteresis (enter >= 35%, exit <= 10%)
  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    const ENTER_RATIO = 0.35;
    const EXIT_RATIO = 0.10;

    const handleIntersection = (entries) => {
      for (const entry of entries) {
        const ratio = entry.intersectionRatio;
        const intersecting = entry.isIntersecting;
        const rootHeight = entry.rootBounds?.height || window.innerHeight || 0;
        const viewportRatio = rootHeight > 0 ? entry.intersectionRect.height / rootHeight : 0;

        if (!isInViewRef.current) {
          if (intersecting && (ratio >= ENTER_RATIO || viewportRatio >= 0.50)) {
            isInViewRef.current = true;
            startFromBeginning();
          } else if (!intersecting || (ratio <= EXIT_RATIO && viewportRatio < 0.35)) {
            hasInitialCheckRef.current = true;
            const video = videoRef.current;
            if (video && (!video.paused || video.currentTime > 0)) {
              pauseAndReset();
            }
          }
        } else {
          if (!intersecting || (ratio <= EXIT_RATIO && viewportRatio < 0.35)) {
            isInViewRef.current = false;
            pauseAndReset();
          }
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: [0, 0.05, 0.1, 0.15, 0.25, 0.35, 0.5, 0.75, 1.0],
    });

    observer.observe(target);

    return () => {
      observer.disconnect();
      isInViewRef.current = false;
      pauseAndReset();
    };
  }, [startFromBeginning, pauseAndReset]);

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden bg-[#141418] ${className}`}>
      {!hasError ? (
        <video
          ref={videoRef}
          autoPlay={isHero && !prefersReducedMotion}
          muted
          playsInline
          preload={isHero ? 'auto' : 'metadata'}
          poster={poster}
          aria-label={ariaLabel}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate noremoteplayback"
          className={`w-full h-full block object-cover ${objectPosition}`}
        >
          <source src={src} type="video/mp4" onError={() => setHasError(true)} />
        </video>
      ) : (
        <img
          src={poster}
          alt={ariaLabel}
          className={`w-full h-full block object-cover ${objectPosition}`}
        />
      )}
    </div>
  );
}
