import Image from 'next/image';
import { features } from './prototypeData';
import styles from './Prototype.module.css';

export default function PackFeatures() {
  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className="page-container">
        <h2 id="features-title" className={`section-header ${styles.title}`}>FEATURES</h2>
      </div>
      <div className={`page-container ${styles.features}`}>
        {features.map(({ id, src, alt, title, text }) => (
          <figure key={id}>
            <Image src={src} alt={alt} width={1400} height={1400} sizes="(min-width: 900px) 25vw, 50vw" />
            <figcaption>
              <strong>{title}</strong>
              <br />
              {text}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
