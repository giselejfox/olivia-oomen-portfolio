'use client';

import Image from 'next/image';
import { packMatches, packs } from './researchData';
import useMatches from './useMatches';
import styles from './Research.module.css';

export default function CompetitiveAudit() {
  const { rowRef, toggle, isOpen, wordOn, productOpacity } = useMatches(packMatches);

  return (
    <section className={styles.section} aria-labelledby="audit-title">
      <div className="page-container">
        <h2 id="audit-title" className={`section-header ${styles.title}`}>COMPETITIVE AUDIT</h2>
        <p>
          We compared six camera packs on the market. The strongest ideas were removable camera inserts
          and back panel access. But half the packs were heavy, bulky or uncomfortable on long hikes,
          and all six were bigger than the 20L pack we had in mind.
        </p>
        <p>Tap a feature or a pack to compare.</p>
      </div>

      <div className={`page-container ${styles.words}`}>
        {Object.keys(packMatches).map((word) => (
          <button
            key={word}
            type="button"
            className={`${styles.word} ${wordOn(word) ? styles.on : ''}`}
            aria-pressed={wordOn(word)}
            onClick={() => toggle(word)}
          >
            {word}
          </button>
        ))}
      </div>

      <div ref={rowRef} className={`page-container ${styles.row} ${styles.auditRow}`}>
        {packs.map(({ id, src, photo, brand, name, price, size, pro, con }) => (
          <button
            key={id}
            type="button"
            data-product={id}
            className={styles.product}
            style={{ opacity: productOpacity(id) }}
            aria-pressed={isOpen(id)}
            onClick={() => toggle(id)}
          >
            <span className={styles.packPhoto}>
              <Image
                src={src}
                alt=""
                width={photo[0]}
                height={photo[1]}
                unoptimized
              />
            </span>
            <span className={styles.packName}>
              <strong>{brand}</strong>
              <br />
              {name}
            </span>
            <span className={styles.packFact}>
              {price}
              <br />
              {size}
            </span>
            <span className={styles.packPoint}>
              <span>+</span>
              <span>{pro}</span>
            </span>
            <span className={styles.packPoint}>
              <span>&minus;</span>
              <span>{con}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
