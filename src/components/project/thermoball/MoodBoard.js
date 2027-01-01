import styles from './MoodBoard.module.css';

// The color and material mood board: horizontal on laptops, vertical on phones
const folder = '/img/thermoball-trek-modular';

export default function MoodBoard() {
  return (
    <div className={styles.board}>
      <picture>
        <source
          media="(max-width: 767.98px)"
          srcSet={`${folder}/color-and-material-phone.webp`}
          width={1050}
          height={2406}
        />
        <img
          src={`${folder}/color-and-material-desktop.webp`}
          width={2704}
          height={1504}
          alt="Color and material mood board. A campfire, golden aspens, a hiker at sunrise, and broken ice sit above a gradient from golden yellow through white to black. Below are a yellow quilted shoe with a black sole, a yellow and white tent, black quilted fabric, a black pack with elastic cord, and a black rubber outsole."
          className={styles.image}
        />
      </picture>
      <div className={styles.gradient} aria-hidden="true" />
    </div>
  );
}
