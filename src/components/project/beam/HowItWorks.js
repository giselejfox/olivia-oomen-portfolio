import LoopingVideo from '../thermoball/LoopingVideo';
import styles from './Beam.module.css';

// Silent loops cut from the Beam film and slowed down
const clips = [
  {
    id: 'lamp', title: 'Turns into a lamp',
    text: 'When it’s not in use, Beam becomes a lamp with adjustable colors.',
    label: 'Beam lighting up as a living room gets dark',
  },
  {
    id: 'interface', title: 'Shows your progress',
    text: 'A mini projector in the base displays the interface on the board. The touch bar moves through average times and success rates by day, week and month.',
    label: 'The interface appearing on Beam’s board, with workout statistics and a workout menu',
  },
  {
    id: 'focal', title: 'Projects a focal point',
    text: 'A point on the floor or the wall helps the user balance. The circles around it slowly fill to show how much time has passed.',
    label: 'The focal point projected on a rug beside the board',
  },
  {
    id: 'fit', title: 'Comes apart and fits together',
    text: 'The board slides into the base, and magnets in the base and the board’s frame hold it steady.',
    label: 'The board lifting out of the slot in the base, then sliding back in',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} aria-labelledby="beam-how-title">
      <div className="page-container">
        <h2 id="beam-how-title" className={`section-header ${styles.title}`}>HOW IT WORKS</h2>
        <p>
          Beam offers users ideas for different exercises and workout routines, including balancing time
          trials, planks, squats, mountain climbers, tricep dips and controlled board movements. Users set
          an amount of time for their workout of choice.
        </p>
      </div>
      <div className={`page-container ${styles.clips}`}>
        {clips.map(({ id, title, text, label }) => (
          <div key={title}>
            <LoopingVideo
              className={styles.clip}
              laptopSrc={`/img/beam/clip-${id}-desktop.mp4`}
              phoneSrc={`/img/beam/clip-${id}-phone.mp4`}
              label={label}
              style={{ backgroundImage: `url(/img/beam/clip-${id}.webp)` }}
            />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
