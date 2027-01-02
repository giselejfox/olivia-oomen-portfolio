'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { moments } from './timelineData';
import styles from './PhotographerTimeline.module.css';

const COUNT = moments.length;
const GAP = 16;
const SECONDS_PER_STOP = 5;
const FADED = 0.25;
const SMALL_YEAR = 16;

const wrap = (value, size) => ((value % size) + size) % size;
// Steps from one position to another going the shorter way around the loop
const shortestWay = (from, to) => {
  const steps = wrap(to - from, COUNT);
  return steps > COUNT / 2 ? steps - COUNT : steps;
};

export default function PhotographerTimeline() {
  const sectionRef = useRef(null);
  const dragRef = useRef(null);
  const [pos, setPos] = useState(0); // can sit between two photos, and keeps counting past the end
  const [width, setWidth] = useState(1440);
  const [dragging, setDragging] = useState(false);
  const [nearby, setNearby] = useState(false);
  // Values the animation reads between renders
  const motion = useRef({ pos: 0, target: 0, playing: true, hover: false, visible: false, moved: 0 });

  const place = useCallback((next) => {
    motion.current.pos = next;
    setPos(next);
  }, []);

  const goTo = useCallback((target) => {
    const m = motion.current;
    m.target = target;
    cancelAnimationFrame(m.frame);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      place(target);
      return;
    }
    let last = performance.now();
    const step = (now) => {
      const ease = 1 - Math.exp(-(now - last) / 130);
      last = now;
      const left = m.target - m.pos;
      if (Math.abs(left) < 0.002) {
        place(m.target);
        return;
      }
      place(m.pos + left * ease);
      m.frame = requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  }, [place]);

  useEffect(() => {
    const section = sectionRef.current;
    const m = motion.current;

    const resize = new ResizeObserver(() => setWidth(section.clientWidth));
    resize.observe(section);

    const inView = new IntersectionObserver(([entry]) => { m.visible = entry.isIntersecting; }, { threshold: 0.3 });
    inView.observe(section);
    const approaching = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNearby(true);
    }, { rootMargin: '800px 0px' });
    approaching.observe(section);

    // Moves on by itself until someone takes over
    const timer = setInterval(() => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (m.playing && m.visible && !m.hover && !still) goTo(m.target + 1);
    }, SECONDS_PER_STOP * 1000);

    // Sideways trackpad scrolling
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      m.playing = false;
      cancelAnimationFrame(m.frame);
      place(m.pos + event.deltaX / (section.clientWidth * 0.38));
      clearTimeout(m.settle);
      m.settle = setTimeout(() => goTo(Math.round(m.pos)), 130);
    };
    section.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      resize.disconnect();
      inView.disconnect();
      approaching.disconnect();
      clearInterval(timer);
      clearTimeout(m.settle);
      cancelAnimationFrame(m.frame);
      section.removeEventListener('wheel', onWheel);
    };
  }, [goTo, place]);

  const pick = (index) => {
    const m = motion.current;
    if (m.moved > 6) return; // the end of a drag, not a tap
    m.playing = false;
    const from = Math.round(m.pos);
    goTo(from + shortestWay(from, index));
  };

  const onKeyDown = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const m = motion.current;
    m.playing = false;
    const next = Math.round(m.target) + step;
    goTo(next);
    sectionRef.current
      .querySelector(`[data-year="${moments[wrap(next, COUNT)].year}"]`)
      ?.focus({ preventScroll: true });
  };

  const onPointerDown = (event) => {
    motion.current.moved = 0;
    if (event.button) return;
    dragRef.current = { x: event.clientX, pos: motion.current.pos, active: false };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const m = motion.current;
    const distance = event.clientX - drag.x;
    m.moved = Math.max(m.moved, Math.abs(distance));
    if (m.moved < 6) return;
    if (!drag.active) {
      drag.active = true;
      m.playing = false;
      event.currentTarget.setPointerCapture(event.pointerId);
      cancelAnimationFrame(m.frame);
      setDragging(true);
    }
    place(drag.pos - distance / (width * (width < 720 ? 0.6 : 0.32)));
  };

  const onPointerUp = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.active) return;
    setDragging(false);
    const { pos: end } = motion.current;
    const moved = end - drag.pos;
    // A short flick still moves on by one
    const flick = Math.abs(moved) > 0.12 && Math.abs(moved) < 0.5;
    goTo(flick ? Math.round(drag.pos) + Math.sign(moved) : Math.round(end));
  };

  // Same margin as .page-container
  const margin = Math.max(36, width / 2 - 648);
  const height = Math.round(Math.max(230, Math.min(width * 0.25, 440)));
  const yearSize = width < 720 ? 46 : 56;
  const widths = moments.map((moment) => Math.round((moment.width / moment.height) * height));
  const starts = widths.map((_, i) => widths.slice(0, i).reduce((sum, w) => sum + w + GAP, 0));
  const loop = widths.reduce((sum, w) => sum + w + GAP, 0);
  const from = wrap(Math.floor(pos), COUNT);
  const to = wrap(from + 1, COUNT);
  const offset = starts[from] + (pos - Math.floor(pos)) * wrap(starts[to] - starts[from], loop);
  const room = margin + Math.max(...widths) + GAP; // photos leave the screen before they loop around
  const active = wrap(Math.round(pos), COUNT);

  const stops = moments.map((moment, i) => {
    const away = Math.abs(shortestWay(pos, i));
    const near = Math.max(0, 1 - away);
    const x = (wrap(starts[i] - offset + room, loop) - room + margin).toFixed(1);
    return {
      ...moment,
      near,
      width: widths[i],
      transform: `translateX(${x}px)`,
      textOpacity: Math.max(0, 1 - away * 2.4),
    };
  });

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="photographer-title"
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => { motion.current.hover = event.pointerType === 'mouse'; }}
      onPointerLeave={() => { motion.current.hover = false; }}
    >
      <div className="page-container">
        <h2 id="photographer-title" className={`section-header ${styles.title}`}>THE CLIMBING PHOTOGRAPHER</h2>
        <p className={styles.intro}>
          Long before digital cameras or social media, people carried cameras into the mountains to
          share beautiful places that few could reach. Even so, our research found no packs on the
          market made for climbing photographers. We wanted to design for the people who climb to
          those places and bring the view back down.
        </p>
      </div>

      <div
        className={`${styles.track} ${dragging ? styles.dragging : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className={styles.photos} style={{ height }}>
          {stops.map((stop, i) => (
            <button
              key={stop.year}
              type="button"
              tabIndex={-1}
              aria-label={`Go to ${stop.year}`}
              className={styles.photo}
              style={{
                width: stop.width,
                transform: stop.transform,
                opacity: (FADED + (1 - FADED) * stop.near).toFixed(3),
              }}
              onClick={() => pick(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/img/onsight/research/timeline-${stop.year}.webp`}
                alt={stop.alt}
                draggable={false}
                loading={nearby ? 'eager' : 'lazy'}
              />
            </button>
          ))}
        </div>

        <div className={styles.years}>
          {stops.map((stop, i) => (
            <button
              key={stop.year}
              type="button"
              data-year={stop.year}
              aria-current={i === active}
              className={styles.year}
              style={{ transform: stop.transform }}
              onClick={() => pick(i)}
            >
              <span
                style={{
                  fontSize: yearSize,
                  color: stop.near > 0.5 ? '#212529' : '#666666',
                  transform: `scale(${(SMALL_YEAR / yearSize + (1 - SMALL_YEAR / yearSize) * stop.near).toFixed(3)})`,
                }}
              >
                {stop.year}
              </span>
            </button>
          ))}
        </div>

        <div className={styles.texts}>
          {stops.map((stop) => (
            <div
              key={stop.year}
              className={styles.text}
              style={{
                width: Math.min(460, width - 2 * margin),
                transform: stop.transform,
                opacity: stop.textOpacity.toFixed(3),
                visibility: stop.textOpacity > 0 ? 'visible' : 'hidden',
              }}
            >
              <p>{stop.text}</p>
              <p className={styles.credit}>
                <a href={stop.url} target="_blank" rel="noopener" draggable={false}>{stop.credit}</a>
                {stop.license && (
                  <>
                    {', '}
                    <a href={stop.licenseUrl} target="_blank" rel="noopener" draggable={false}>{stop.license}</a>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
