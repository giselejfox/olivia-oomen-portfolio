'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { groups, modes, products } from './packabilityData';
import styles from './Packability.module.css';

export default function PackabilityInteractive() {
  // "open" is the selected word or product
  const [{ open, group }, setState] = useState({ open: null, group: 0 });
  const rowRef = useRef(null);

  const pick = (id, nextGroup) =>
    setState((current) => ({ group: nextGroup, open: current.open === id ? null : id }));

  // On phones the row scrolls sideways, so bring the first match for a word into view
  useEffect(() => {
    const row = rowRef.current;
    if (!modes[open] || !row) return;
    const first = groups[group].products.find((id) => modes[open].includes(id));
    const item = row.querySelector(`[data-product="${first}"]`);
    row.scrollLeft = item.offsetLeft - row.firstElementChild.offsetLeft;
  }, [open, group]);

  return (
    <section className={`page-container ${styles.section}`} aria-labelledby="packability-title">
      <h3 id="packability-title" className={styles.title}>MODES OF PACKABILITY</h3>
      <div className={styles.intro}>
        <p>
          I took inspiration from a range of products, including outdoor gear, to explore different
          modes of packability.
        </p>
        <p>Tap a word or a product to see how it packs.</p>
      </div>

      <div className={styles.words}>
        {groups.map(({ words }, index) => (
          <div key={words[0]} className={styles.wordGroup}>
            {words.map((word) => {
              const on = open === word || modes[word].includes(open);
              return (
                <button
                  key={word}
                  type="button"
                  className={`${styles.word} ${index === group ? styles.current : ''} ${on ? styles.on : ''}`}
                  aria-pressed={on}
                  onClick={() => pick(word, index)}
                >
                  {word}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className={styles.frame}>
        <div
          key={group}
          ref={rowRef}
          className={`${styles.row} ${groups[group].products.length < 5 ? styles.shortRow : ''}`}
        >
          {groups[group].products.map((id) => {
            const product = products[id];
            const on = open === id;
            const visible = !open || on || modes[open]?.includes(id);
            return (
              <button
                key={id}
                type="button"
                data-product={id}
                className={styles.product}
                style={{
                  '--w': product.width,
                  '--phone-w': product.phoneWidth,
                  opacity: visible ? 1 : 0.2,
                }}
                aria-pressed={on}
                onClick={() => pick(id, group)}
              >
                <span className={styles.images}>
                  {product.images.map((image) => (
                    <span
                      key={image.src}
                      className={styles.image}
                      style={{
                        '--w': image.displayWidth,
                        '--phone-w': image.phoneDisplayWidth,
                        aspectRatio: `${image.width} / ${image.height}`,
                      }}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        quality={90}
                      />
                      {image.unpacked && (
                        <svg aria-hidden="true" viewBox={`0 0 ${image.width} ${image.height}`}>
                          <polygon points={image.unpacked} style={{ opacity: on ? 0.86 : 0 }} />
                        </svg>
                      )}
                    </span>
                  ))}
                </span>
                <span className={styles.label}>
                  <strong>{product.brand}</strong>
                  <br />
                  {product.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
