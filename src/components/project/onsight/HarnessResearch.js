'use client';

import { useState } from 'react';
import Image from 'next/image';
import { harnessGroups, harnessMatches } from './researchData';
import useMatches from './useMatches';
import styles from './Research.module.css';

export default function HarnessResearch() {
  const [group, setGroup] = useState(0);
  const { rowRef, toggle, isOpen, wordOn, productOpacity } = useMatches(harnessMatches);
  const { unit, products } = harnessGroups[group];

  return (
    <section className={styles.section} aria-labelledby="harness-title">
      <div className="page-container">
        <h2 id="harness-title" className={`section-header ${styles.title}`}>HARNESS RESEARCH</h2>
        <p>
          We looked at how other packs and harnesses carry gear, from the shoulder straps to openings
          in the side and back. Tap a word or a product to see which ones go together.
        </p>
      </div>

      <div className={`page-container ${styles.wordGroups}`}>
        {harnessGroups.map(({ words }, index) => (
          <div key={words[0]} className={styles.words}>
            {words.map((word) => (
              <button
                key={word}
                type="button"
                className={`${styles.word} ${index === group ? '' : styles.otherGroup} ${wordOn(word) ? styles.on : ''}`}
                aria-pressed={wordOn(word)}
                onClick={() => {
                  setGroup(index);
                  toggle(word);
                }}
              >
                {word}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div
        key={group}
        ref={rowRef}
        className={`page-container ${styles.row} ${styles.harnessRow}`}
        style={{ '--laptop-unit': `${unit}cqw` }}
      >
        {products.map(({ id, src, alt, size, width, label }) => (
          <button
            key={id}
            type="button"
            data-product={id}
            className={styles.product}
            style={{ width: `calc(var(--unit) * ${width})`, opacity: productOpacity(id) }}
            aria-pressed={isOpen(id)}
            onClick={() => toggle(id)}
          >
            <Image src={src} alt={alt} width={size[0]} height={size[1]} unoptimized />
            <span className={styles.harnessLabel}>{label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
