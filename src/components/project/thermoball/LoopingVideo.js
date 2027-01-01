'use client';

import { useEffect, useRef } from 'react';

// A silent, looping video with separate laptop and phone files.
// Give it a className that sets its shape and a still to show while it loads.
const phoneQuery = '(max-width: 767.98px)';

export default function LoopingVideo({ laptopSrc, phoneSrc, label, className, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const phone = window.matchMedia(phoneQuery);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let inView = false;

    // Browsers only autoplay silent videos. If playing is blocked, the still stays visible.
    video.muted = true;
    const update = () => {
      if (reducedMotion) return;
      if (inView) video.play().catch(() => {});
      else video.pause();
    };

    // Pick the other version when the window crosses the phone width
    const swap = () => {
      video.load();
      update();
    };

    // Play only while on screen
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });

    // People who ask their device for less motion get a play button instead
    if (reducedMotion) video.controls = true;
    observer.observe(video);
    phone.addEventListener('change', swap);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', swap);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={label}
    >
      <source media={phoneQuery} src={phoneSrc} type="video/mp4" />
      <source src={laptopSrc} type="video/mp4" />
    </video>
  );
}
