import Image from 'next/image';
import { moments } from './prototypeData';
import styles from './Prototype.module.css';

export default function InUse() {
  return (
    <section className={styles.section} aria-labelledby="in-use-title">
      <div className="page-container">
        <h2 id="in-use-title" className={`section-header ${styles.title}`}>A DAY ON THE WALL</h2>
      </div>
      <div className={`page-container ${styles.moments}`}>
        {[moments.slice(0, 2), moments.slice(2)].map((row) => (
          <div key={row[0].id} className={styles.momentRow}>
            {row.map(({ id, src, alt, size, title, text }) => (
              <figure key={id} style={{ '--ratio': size[0] / size[1] }}>
                <Image
                  src={src}
                  alt={alt}
                  width={size[0]}
                  height={size[1]}
                  sizes={size[0] > size[1] ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
                />
                <figcaption>
                  <strong>{title}</strong>
                  <br />
                  {text}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
