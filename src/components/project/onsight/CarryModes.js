import Image from 'next/image';
import { carryModes } from './prototypeData';
import styles from './Prototype.module.css';

const sizes = '(min-width: 768px) 50vw, 100vw';

export default function CarryModes() {
  return (
    <section className={styles.section} aria-labelledby="carry-title">
      <div className="page-container">
        <h2 id="carry-title" className={`section-header ${styles.title}`}>CARRY MODES</h2>
        <p>
          The camera bag moves with the day. It rides in front on the hike in, then shifts to the side
          once the climbing starts.
        </p>
      </div>
      <div className={`page-container ${styles.modes}`}>
        {carryModes.map(({ id, title, text, photo, detail }) => (
          <div key={id} className={styles.mode}>
            <Image src={photo.src} alt={photo.alt} width={1600} height={2000} sizes={sizes} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <Image src={detail.src} alt={detail.alt} width={1600} height={1067} sizes={sizes} />
          </div>
        ))}
      </div>
    </section>
  );
}
