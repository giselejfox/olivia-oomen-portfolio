import PhotoRow from './PhotoRow';
import styles from './Beam.module.css';

// One drawing style for all five: the same box, line width and rounded ends
const painPoints = [
  {
    text: 'Time spent balancing is hard to track',
    icon: <><circle cx="32" cy="36" r="20" /><path d="M32 36V24M26 8h12M32 8v8M48 18l4 4" /></>,
  },
  {
    text: 'Progress over time is hard to see',
    icon: <><path d="M8 54h48M16 54V42M28 54V34M40 54V38M52 54V26" /><path d="M14 30l12-10 12 6 14-14M42 12h10v10" /></>,
  },
  {
    text: 'Boards are hard to store when not in use',
    icon: <><path d="M8 32h42v24H8zM8 42h42" /><path d="M20 32L40 8a5 5 0 017-1l3 2a5 5 0 011 7L38 32" /></>,
  },
  {
    text: 'Their looks rarely suit a home interior',
    icon: <><path d="M8 30L32 10l24 20M14 26v28h36V26" /><path d="M25 35l14 14M39 35L25 49" /></>,
  },
  {
    text: 'New workout ideas are hard to come up with',
    icon: <><path d="M24 44c0-6-8-9-8-20a16 16 0 0132 0c0 11-8 14-8 20zM25 51h14M28 57h8" /></>,
  },
];

const boardPhotos = [
  {
    photos: [
      { id: 'board-feet', size: [750, 394], alt: 'Feet in boots on a tilted balance board' },
      { id: 'board-desk', size: [750, 501], alt: 'Person standing on a balance board at a desk' },
      { id: 'board-office', size: [750, 500], alt: 'One person on a balance stool and another standing on a balance board, both at desks' },
    ],
    caption: 'While standing and working',
  },
  {
    photos: [
      { id: 'board-plank', size: [240, 346], alt: 'Person holding a side plank with one hand on a round balance board' },
      { id: 'board-roller', size: [244, 384], alt: 'Person balancing on a board on top of a roller' },
    ],
    caption: 'For exercise',
  },
];

export default function Research() {
  return (
    <div className={styles.research}>
      <div className={`page-container ${styles.text}`}>
        <p>
          Balance boards have several health benefits, including increasing coordination, strengthening
          leg muscles, helping injury recovery and improving posture. However, five pain points stood out.
        </p>
      </div>
      <ul className={`page-container ${styles.painPoints}`}>
        {painPoints.map(({ text, icon }) => (
          <li key={text}>
            <svg viewBox="0 0 64 64" aria-hidden="true">{icon}</svg>
            {text}
          </li>
        ))}
      </ul>
      <div className={`page-container ${styles.text}`}>
        <p>
          These pain points were seen as opportunities to enhance the user experience of balance boards
          using new technology and innovative design.
        </p>
      </div>
      <PhotoRow groups={boardPhotos} />
    </div>
  );
}
