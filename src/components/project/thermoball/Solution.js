import styles from './Solution.module.css';

// Phone versions of two Solution graphics, cut from the original Contentful
// images so the shoes are larger and the labels are real, readable text.
const folder = '/img/thermoball-trek-modular/solution';

function Picture({ file, width = 1000, height, alt, className }) {
  return (
    <img
      src={`${folder}/${file}.webp`}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}

export function LineArtPhone() {
  return (
    <div className={`page-container ${styles.lineArt}`}>
      <h3 className={styles.label}>Sandal</h3>
      <Picture file="sandal" height={315} alt="Line art of the corded sandal, side view" />

      <h3 className={styles.label}>Puffer Bootie</h3>
      <Picture file="bootie-side" height={350} alt="Line art of the puffer bootie, side view" />
      <Picture file="bootie-sole" height={375} alt="Line art of the bottom of the puffer bootie" />

      <h3 className={styles.label}>Assembled Camp Shoe</h3>
      <Picture file="assembled-side" height={385} alt="Line art of the assembled camp shoe, side view" />
      <div className={styles.views}>
        <Picture file="assembled-top" height={405} alt="Top view" />
        <Picture file="assembled-sole" height={403} alt="Bottom view" />
        <Picture file="assembled-tilted" height={385} alt="Opposite side view, upside down" />
        <Picture file="assembled-back" width={500} height={398} alt="Back view" className={styles.back} />
      </div>
    </div>
  );
}

const materials = [
  ['ripstop', '100% recycled P.E.T. ripstop with non-PFC DWR'],
  ['insulation', 'THERMOBALL™ 100% recycled polyester insulation'],
  ['ribbed-elastic', 'Ribbed elastic (easy on/off and trapping heat through precise fit)'],
  ['reflective-cord', 'Elastic cord with reflective fleck'],
];

export function MaterialsPhone() {
  return (
    <div>
      <ul className={`page-container ${styles.materials}`}>
        {materials.map(([file, text]) => (
          <li key={file}>
            <Picture file={file} width={192} height={192} alt="" />
            {text}
          </li>
        ))}
      </ul>
      <Picture
        file="materials-shoe"
        width={1560}
        height={918}
        alt="The assembled camp shoe moving from light into darkness, where the reflective cord glows"
        className={styles.shoe}
      />
    </div>
  );
}
