import Image from 'next/image';
import PhotoRow from './PhotoRow';
import styles from './Beam.module.css';

// One shape for all four, so the grid lines up
const size = [1500, 960];

const rows = [
  [
    { photos: [{ id: 'render-balance', size, alt: 'Person balancing on Beam' }], caption: 'Balancing' },
    { photos: [{ id: 'render-plank', size, alt: 'Person in a plank on Beam, looking at the focal point on the floor' }], caption: 'Planking with the focal point' },
  ],
  [
    { photos: [{ id: 'render-touch', size, alt: 'Finger on the touch bar at the top of Beam’s base' }], caption: 'Using the touch bar' },
    { photos: [{ id: 'render-day', size, alt: 'Black Beam standing in a sunny living room' }], caption: 'In the living room, in black' },
  ],
];

export default function FinalRenders() {
  return (
    <section className={styles.section} aria-labelledby="beam-renders-title">
      <h2 id="beam-renders-title" className={`page-container section-header ${styles.title}`}>FINAL RENDERS</h2>
      <Image
        className={styles.wide}
        src="/img/beam/render-living-room.webp"
        alt="Beam lit up as a lamp in a dark living room"
        width={2500}
        height={1667}
        sizes="100vw"
        quality={85}
      />
      <div className={styles.rows}>
        {rows.map((groups) => <PhotoRow key={groups[0].caption} groups={groups} />)}
      </div>
    </section>
  );
}
