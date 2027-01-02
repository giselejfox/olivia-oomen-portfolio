import PhotoRow from './PhotoRow';
import styles from './Beam.module.css';

const words = ['Sustainable', 'Minimal', 'Elegant', 'Convertible'];

const rows = [
  [
    {
      photos: [
        { id: 'mood-mirror', size: [658, 490], alt: 'Bathroom mirror showing the weather, the time and messages' },
        { id: 'mood-yoga', size: [474, 372], alt: 'Person doing yoga in front of a smart workout mirror' },
      ],
      caption: 'Smart mirrors',
    },
    {
      photos: [
        { id: 'mood-pink', size: [524, 678], alt: 'Oval wall light filling a room with pink light' },
        { id: 'mood-lamp', size: [524, 524], alt: 'Table lamp with a rounded mesh shade against a coral wall' },
      ],
      caption: 'Ambient lighting',
    },
  ],
  [
    {
      photos: [
        { id: 'mood-table', size: [800, 483], alt: 'Table and chairs with cork bases and speckled tops' },
        { id: 'mood-cork', size: [800, 351], alt: 'Close-up of black cork' },
        { id: 'mood-swatches', size: [535, 186], alt: 'Speckled material samples in gray, blue and green' },
      ],
      caption: 'Cork and speckled materials',
    },
  ],
];

export default function MoodBoard() {
  return (
    <div className={styles.mood}>
      <ul className={`page-container ${styles.words}`}>
        {words.map((word) => <li key={word}>{word}</li>)}
      </ul>
      {rows.map((groups) => <PhotoRow key={groups[0].caption} groups={groups} />)}
    </div>
  );
}
