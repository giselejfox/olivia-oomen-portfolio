import Image from 'next/image';
import styles from './Beam.module.css';

// Placed on a canvas 1800 by 1060. x and y are the point on the product,
// and labelY is the height of the label beside it.
const callouts = [
  { side: 'left', x: 876, y: 287, labelY: 230, name: 'Board', text: 'Prismatic screen adhered to laminated ion-toughened glass' },
  { side: 'left', x: 813, y: 697, labelY: 560, name: 'Touch bar', text: 'Silicone', photo: { id: 'touch-bar', size: [200, 118] } },
  { side: 'left', x: 800, y: 854, labelY: 880, name: 'Padding', text: 'Cork' },
  { side: 'right', x: 923, y: 659, labelY: 300, name: 'Projector', text: 'Mini projector with adjustable angle and surface sensing', photo: { id: 'projector', size: [198, 118] } },
  { side: 'right', x: 943, y: 717, labelY: 620, name: 'Lining', text: 'Felt', photo: { id: 'lining', size: [178, 166] } },
  { side: 'right', x: 980, y: 943, labelY: 920, name: 'Charging', text: 'USB-C', photo: { id: 'charging', size: [176, 162] } },
];

const down = (value) => `${(value / 1060) * 100}%`;

export default function Details() {
  return (
    <section className={styles.section} aria-labelledby="beam-details-title">
      <div className="page-container">
        <h2 id="beam-details-title" className={`section-header ${styles.title}`}>DESIGN DETAILS</h2>
        <div className={styles.details}>
          <Image
            className={styles.product}
            src="/img/beam/details.webp"
            alt="Beam standing upright as a lamp, with its glass board in a cork base"
            width={400}
            height={1080}
            unoptimized
          />
          <svg className={styles.lines} viewBox="0 0 1800 1060" aria-hidden="true">
            {callouts.map(({ side, x, y, labelY, name }) => (
              <g key={name}>
                <line x1={side === 'left' ? 470 : 1330} y1={labelY} x2={x} y2={y} />
                <circle cx={x} cy={y} r="6" />
              </g>
            ))}
          </svg>
          <ul className={styles.callouts}>
            {callouts.map(({ side, labelY, name, text, photo }) => (
              <li key={name} className={styles[side]} style={{ '--y': down(labelY) }}>
                <div>
                  <strong>{name}</strong>
                  {text}
                </div>
                {photo && (
                  <Image src={`/img/beam/detail-${photo.id}.webp`} alt="" width={photo.size[0]} height={photo.size[1]} unoptimized />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
