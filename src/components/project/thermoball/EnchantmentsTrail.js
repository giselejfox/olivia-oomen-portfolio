'use client';

import { useEffect, useRef } from 'react';
import styles from './Enchantments.module.css';

// The Enchantments trail animation: horizontal on laptops, vertical on phones
const folder = '/img/thermoball-trek-modular';
const phoneQuery = '(max-width: 767.98px)';

export default function EnchantmentsTrail() {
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
      className={styles.trail}
      style={{
        '--still-horizontal': `url(${folder}/enchantments-horizontal.webp)`,
        '--still-vertical': `url(${folder}/enchantments-vertical.webp)`,
      }}
      loop
      muted
      playsInline
      preload="metadata"
      aria-label="Animated trail map of The Enchantments from Stuart / Colchuck Trailhead to Snow Lake Trailhead, with a key for hiking boot, camp sandal, and tent socks, over a photo of two backpackers at a lit tent"
    >
      <source media={phoneQuery} src={`${folder}/enchantments-trail-phone.mp4`} type="video/mp4" />
      <source src={`${folder}/enchantments-trail-desktop.mp4`} type="video/mp4" />
    </video>
  );
}
