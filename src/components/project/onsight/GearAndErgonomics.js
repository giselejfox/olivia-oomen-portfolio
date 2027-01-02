import Image from 'next/image';
import styles from './GearAndErgonomics.module.css';

const folder = '/img/onsight/research';

const packing = [
  { src: 'gear-packing', label: 'Packing', alt: 'A climber loading the gear from the table into a pack' },
  { src: 'gear-wearing-pack', label: 'Carrying', alt: 'The climber wearing the loaded pack' },
  { src: 'gear-geared-up', label: 'Geared up, side', alt: 'The climber in a helmet with the pack on and a full rack of gear on the harness' },
  { src: 'gear-front', label: 'Geared up, front', alt: 'The geared-up climber from the front, with the pack straps and harness clear of each other' },
  { src: 'camera-chest', label: 'Camera on the chest', alt: 'Camera clipped high on the chest of a running vest' },
  { src: 'camera-side', label: 'Camera at the side', alt: 'Camera slung at the side, between the pack and a full rack of gear' },
  { src: 'camera-reach', label: 'Reaching back for it', alt: 'Climber lifting an elbow high to reach a camera behind them' },
];

const wall = [
  { src: 'wall-1-climbing', label: 'Climbing', alt: 'Climber stepping up with the foam camera on the side of the lower back' },
  { src: 'wall-2-reaching', label: 'Reaching', alt: 'Climber reaching for a high hold, foam camera still on the lower back' },
  { src: 'wall-3-photo', label: 'Taking a photo', alt: 'Climber holding the foam camera up to one eye' },
  { src: 'wall-4-climbing', label: 'Climbing', alt: 'Second climber with the foam camera slung to the side of the lower back' },
  { src: 'wall-5-photo', label: 'Taking a photo', alt: 'Second climber holding the foam camera up to one eye' },
];

function PhotoRow({ photos, width, height, className = '' }) {
  return (
    <div className={`page-container ${styles.row} ${className}`}>
      {photos.map(({ src, label, alt }) => (
        <figure key={src}>
          <Image
            src={`${folder}/${src}.jpg`}
            alt={alt}
            width={width}
            height={height}
            unoptimized
          />
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function GearAndErgonomics() {
  return (
    <div className={styles.section}>
      <section aria-labelledby="gear-title">
        <div className="page-container">
          <h2 id="gear-title" className={`section-header ${styles.title}`}>GEAR INVENTORY</h2>
          <p className={styles.lastText}>
            We started with a personal inventory, knolling everything a climber would carry in their
            pack, plus camera gear. Seeing it all together helped us work out how much volume the pack
            needed. Then we packed it, carried it and geared up in it to see where everything ends up on
            the body, and tried a real camera in different spots with a full rack on.
          </p>
        </div>
        <div className={`page-container ${styles.gear}`}>
          <Image
            src={`${folder}/gear-inventory.jpg`}
            alt="Everything in a climbing photographer's pack laid out on a workshop table: rope, helmet, harness, shoes, chalk bag, protection, quickdraws, jackets, water, snacks, a camera and a spare lens"
            width={1590}
            height={840}
            unoptimized
            className={styles.table}
          />
          <PhotoRow photos={packing} width={1200} height={1500} />
        </div>
      </section>

      <section className={styles.ergonomics} aria-labelledby="ergonomics-title">
        <div className="page-container">
          <h2 id="ergonomics-title" className={`section-header ${styles.title}`}>ERGONOMICS ON THE WALL</h2>
          <p>
            Climbing is already dynamic. Every time your body changes angle, gravity pulls on your gear
            in a different direction. To see what happens when you add a camera, we made a foam
            prototype of one, took people to the climbing gym and had them act out taking photos
            mid-climb.
          </p>
          <p className={styles.lastText}>
            While they moved, they kept it on the side of the lower back. To take a photo, they brought
            it up to the eye. On the approach hike, many people wanted it somewhere in front of them,
            like the chest.
          </p>
        </div>
        <PhotoRow photos={wall} width={1062} height={1668} className={styles.wall} />
      </section>
    </div>
  );
}
