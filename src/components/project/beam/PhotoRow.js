import Image from 'next/image';
import styles from './Beam.module.css';

const ratio = ({ size }) => size[0] / size[1];

// Photos in a row share one height. On phones the row scrolls sideways.
// Each group is one or more photos with a caption under them.
export default function PhotoRow({ groups, className = '' }) {
  return (
    <div className={`page-container ${styles.row} ${className}`}>
      {groups.map(({ photos, caption }) => (
        <figure
          key={photos[0].id}
          style={{ '--ratio': photos.reduce((sum, photo) => sum + ratio(photo), 0), '--gaps': photos.length - 1 }}
        >
          <div>
            {photos.map(({ id, size, alt }) => (
              <div key={id} style={{ flexGrow: 100 * ratio({ size }), aspectRatio: `${size[0]} / ${size[1]}` }}>
                <Image src={`/img/beam/${id}.webp`} alt={alt} fill sizes="(min-width: 768px) 50vw, 90vw" quality={85} />
              </div>
            ))}
          </div>
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
