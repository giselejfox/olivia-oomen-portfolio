'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { figure, shoePath, zones } from './packingData';
import styles from './Packing.module.css';

const packZones = zones.filter((zone) => zone.points);

// Phones keep space below the pack for the details, so one section is always open there.
// "Bulky, lightweight" has the most gear, so it fills that space.
const phoneQuery = '(max-width: 767.98px)';
const phoneDefault = 'g';

// A white cover over the whole picture with the zone cut out of it
const coverAround = (points = '') =>
  `M0 0H755V1060H0Z ${points && `M${points.split(' ').join(' L')}Z`}`;

const CampShoe = ({ transform, large }) => (
  <g transform={transform}>
    <g className={styles.shoe} style={{ transform: `scale(${large ? 1.15 : 1})` }}>
      <path d={shoePath} fill="#ffffff" stroke="#ffffff" strokeWidth="13" strokeLinejoin="round" />
      <path d={shoePath} fill="#111111" />
    </g>
  </g>
);

export default function PackingInteractive() {
  const [openId, setOpenId] = useState(null);
  const open = zones.find((zone) => zone.id === openId);
  const toggle = (id) => {
    const closed = window.matchMedia(phoneQuery).matches ? phoneDefault : null;
    setOpenId((current) => (current === id ? closed : id));
  };
  const shoesOpen = openId === 'c';

  useEffect(() => {
    const phone = window.matchMedia(phoneQuery);
    const reset = () => setOpenId(phone.matches ? phoneDefault : null);
    reset();
    phone.addEventListener('change', reset);
    return () => phone.removeEventListener('change', reset);
  }, []);

  return (
    <section className={`page-container ${styles.section}`} aria-labelledby="packing-title">
      <div className={styles.layout}>
        <div className={styles.text}>
          <h3 id="packing-title" className={styles.title}>PACKING</h3>
          <p>
            Because of debris from walking and moisture from rain, puddles, or snow,{' '}
            <strong>camp shoes are often clipped to the outside of the pack.</strong> Another common
            spot is the <strong>bottom of the pack,</strong> near other bulky, lightweight gear.
          </p>
          <p>Tap a part of the pack to see what goes there.</p>
          <button
            type="button"
            className={styles.shoeButton}
            aria-pressed={shoesOpen}
            onClick={() => toggle('c')}
          >
            <svg aria-hidden="true" width="48" height="18" viewBox="0 0 150 57">
              <path d={shoePath} fill="#111111" />
            </svg>
            Camp shoes
          </button>
        </div>

        <div className={styles.figure}>
          <div className={styles.photo}>
            <Image
              src={figure.src}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
              sizes="(min-width: 1436px) 560px, (min-width: 768px) 39vw, 303px"
              quality={90}
            />
          </div>

          <svg className={styles.overlay} viewBox="0 0 755 1060" aria-hidden="true">
            {zones.map((zone) => (
              <path
                key={zone.id}
                className={styles.cover}
                d={coverAround(zone.points)}
                fillRule="evenodd"
                style={{ opacity: openId === zone.id ? 0.68 : 0 }}
              />
            ))}
            {packZones.map((zone) => (
              <polygon
                key={zone.id}
                className={styles.zone}
                points={zone.points}
                onClick={() => toggle(zone.id)}
              />
            ))}
            <g className={styles.shoes} style={{ opacity: openId && !shoesOpen ? 0.35 : 1 }}>
              <CampShoe
                transform="translate(744 736) rotate(-90) scale(1.05) translate(-75 -28.5)"
                large={shoesOpen}
              />
              <CampShoe
                transform="translate(530 868) scale(1.22) translate(-75 -28.5)"
                large={shoesOpen}
              />
            </g>
          </svg>

          {packZones.map((zone) => (
            <button
              key={zone.id}
              type="button"
              className={styles.spot}
              style={zone.spot}
              aria-label={zone.name}
              aria-pressed={openId === zone.id}
              onClick={() => toggle(zone.id)}
            >
              <span>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
                  <path
                    d={openId === zone.id ? 'M1 6H11' : 'M6 1V11M1 6H11'}
                    stroke="#111111"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </button>
          ))}
          <button
            type="button"
            className={`${styles.shoeSpot} ${styles.shoeSpotOutside}`}
            aria-label="Camp shoes, clipped outside"
            aria-pressed={shoesOpen}
            onClick={() => toggle('c')}
          />
          <button
            type="button"
            className={`${styles.shoeSpot} ${styles.shoeSpotBottom}`}
            aria-label="Camp shoes, packed at the bottom"
            aria-pressed={shoesOpen}
            onClick={() => toggle('c')}
          />
        </div>

        <div className={`${styles.panel} ${open ? styles.panelOpen : ''}`} aria-live="polite">
          {open && (
            <>
              <h4 className={styles.zoneName}>
                <span style={{ background: open.color }} />
                {open.name}
              </h4>
              <p>{open.text}</p>
              {open.gear.map((row) => (
                <div key={row[0].src} className={styles.gear}>
                  {row.map((item) => (
                    <Image
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      quality={90}
                      style={{ width: item.share }}
                    />
                  ))}
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
