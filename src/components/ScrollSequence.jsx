import React, { useRef, useEffect, useState, useCallback } from 'react';

/**
 * Scroll-scrubbed canvas image sequence component
 * - Center-pinned sticky canvas below header (top-24)
 * - DPR scaling, smooth cover rendering
 * - Eager preload & zero flicker
 */
export default function ScrollSequence({
  sequenceKey,
  frameCount,
  overlayGradient = false,
  className = "",
  badgeText = null,
  isHero = false,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef(new Map());
  const activeFrameRef = useRef(1);
  const rafIdRef = useRef(null);
  const isMountedRef = useRef(false);

  const getFramePath = useCallback((index) => {
    const padded = String(index).padStart(3, '0');
    return `/sequences/${sequenceKey}/frame_${padded}.webp`;
  }, [sequenceKey]);

  // Draw frame helper
  const drawFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    let img = imagesRef.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < frameCount; offset++) {
        const prev = imagesRef.current.get(frameIndex - offset);
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current.get(frameIndex + offset);
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const requiredWidth = Math.round(width * dpr);
    const requiredHeight = Math.round(height * dpr);

    if (canvas.width !== requiredWidth || canvas.height !== requiredHeight) {
      canvas.width = requiredWidth;
      canvas.height = requiredHeight;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Cover calculation
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      renderWidth = width;
      renderHeight = width / imgRatio;
      offsetX = 0;
      offsetY = (height - renderHeight) / 2;
    } else {
      renderHeight = height;
      renderWidth = height * imgRatio;
      offsetX = (width - renderWidth) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    ctx.restore();
    activeFrameRef.current = frameIndex;
  }, [frameCount]);

  // Eager preload
  useEffect(() => {
    isMountedRef.current = true;
    const cache = imagesRef.current;

    // Load Frame 1 first
    const firstImg = new Image();
    firstImg.src = getFramePath(1);
    firstImg.onload = () => {
      if (!isMountedRef.current) return;
      cache.set(1, firstImg);
      drawFrame(1);

      // Preload all remaining frames
      for (let i = 2; i <= frameCount; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        const idx = i;
        img.onload = () => {
          if (!isMountedRef.current) return;
          cache.set(idx, img);
          if (activeFrameRef.current === idx) {
            drawFrame(idx);
          }
        };
      }
    };

    return () => {
      isMountedRef.current = false;
    };
  }, [frameCount, getFramePath, drawFrame]);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      if (rafIdRef.current) return;

      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const totalScrollable = rect.height - viewportHeight;
        if (totalScrollable <= 0) {
          drawFrame(1);
          return;
        }

        const scrolled = -rect.top;
        const rawProgress = scrolled / totalScrollable;
        const progress = Math.max(0, Math.min(1, rawProgress));

        const targetFrame = Math.min(
          frameCount,
          Math.max(1, Math.floor(progress * (frameCount - 1)) + 1)
        );

        drawFrame(targetFrame);
      });
    };

    const handleResize = () => {
      drawFrame(activeFrameRef.current);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          drawFrame(activeFrameRef.current);
        }
      });
    }, { threshold: [0, 0.5, 1] });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // Initial draw
    setTimeout(handleScroll, 50);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [frameCount, drawFrame]);

  return (
    <div 
      ref={containerRef} 
      className={`relative w-full ${isHero ? 'h-[240vh]' : 'h-[200vh]'} ${className}`}
    >
      <div 
        className={`sticky ${
          isHero 
            ? 'top-0 h-screen w-full rounded-none' 
            : 'top-24 sm:top-28 h-[55vh] sm:h-[70vh] rounded-2xl border border-[#2A2A36] shadow-2xl shadow-black/80'
        } overflow-hidden bg-[#141418] flex items-center justify-center`}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block object-cover"
        />

        {/* Featured vehicle badge */}
        {badgeText && (
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-[#0B0B0D]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#2A2A36] text-xs font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#E31B23]" />
            <span>{badgeText}</span>
          </div>
        )}

        {/* Gradient overlays for hero */}
        {overlayGradient && (
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/60 sm:bg-gradient-to-r sm:from-[#0B0B0D]/95 sm:via-[#0B0B0D]/50 sm:to-transparent" />
        )}

        {/* Bottom scrub indicator (for zigzag cards) */}
        {!isHero && (
          <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between text-[11px] text-slate-400 bg-[#0B0B0D]/85 backdrop-blur-sm px-3 py-1.5 rounded-md border border-[#2A2A36]/60 pointer-events-none">
            <span>Scroll page to inspect motion</span>
            <span className="text-[#E31B23] font-semibold">{frameCount} Frames</span>
          </div>
        )}
      </div>
    </div>
  );
}
