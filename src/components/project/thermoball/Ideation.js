import styles from './Ideation.module.css';

// The Thermoball Ideation section. Each graphic is cut from the original
// Contentful board, so phones can show fewer, larger pieces.
const folder = '/img/thermoball-trek-modular/ideation';

const sketchesAlt =
  'Ideation sketches of packable camp shoes, with handwritten notes: detach, nest, fold, roll, and compress.';

function Photo({ file, width, height, alt, className, loading }) {
  return (
    <img
      src={`${folder}/${file}.webp`}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
    />
  );
}

// Lazy loading means each device only downloads the version it shows
export function IdeationSketches() {
  return (
    <div className={`page-container ${styles.block}`}>
      <Photo loading="lazy" file="sketches" width={2592} height={1056} alt={sketchesAlt} className={styles.laptopOnly} />
      <div className={styles.phoneSketches}>
        <Photo loading="lazy" file="sketches-phone-1" width={1170} height={1604} alt="Sketches of shoes with uppers that detach" />
        <Photo loading="lazy" file="sketches-phone-2" width={1170} height={1371} alt="Sketches of shoes that nest together in a stuff sack or fold flat" />
        <Photo loading="lazy" file="sketches-phone-3" width={1170} height={1262} alt="Sketches of quilted shoes with straps and outsoles" />
        <Photo loading="lazy" file="sketches-phone-4" width={1170} height={1572} alt="Sketches of shoes that roll, compress, and detach" />
      </div>
    </div>
  );
}

export function VizcomGrid() {
  return (
    <picture className={styles.block}>
      <source media="(max-width: 767.98px)" srcSet={`${folder}/vizcom-phone.webp`} width={1170} height={895} />
      <img
        src={`${folder}/vizcom.webp`}
        width={3840}
        height={1667}
        alt="Grid of shoe variations made in Vizcom, with a few in full color and the rest faded"
      />
    </picture>
  );
}

function ConceptHeading({ title, line }) {
  return (
    <div className={styles.heading}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.line}>{line}</p>
    </div>
  );
}

const conceptOneViews = [
  'Yellow quilted shoe with a translucent sole, front angle',
  'Side view',
  'Back angle',
  'Textured bottom of the outsole',
  'Top view',
  'The openwork outsole on its own, side view',
  'The quilted bootie without its outsole',
  'The outsole on its own, from above',
];

export function ConceptOne() {
  return (
    <section className={`page-container ${styles.block}`}>
      <ConceptHeading title="CONCEPT 1" line="Glow-in-the-dark rubber sole" />
      <div className={styles.conceptOne}>
        <Photo file="concept-1-glow" width={1200} height={1297} alt="The shoe worn in a dark forest with its sole glowing bright yellow" className={styles.glow} />
        <Photo file="concept-1-fold" width={800} height={669} alt="Hands folding the flexible outsole" className={styles.fold} />
        <Photo file="concept-1-pocket" width={800} height={673} alt="The folded outsole sliding into a backpack side pocket" className={styles.pocket} />
        <div className={styles.viewsOne}>
          {conceptOneViews.map((alt, i) => (
            <Photo key={alt} file={`concept-1-view-${i + 1}`} width={640} height={377} alt={alt} />
          ))}
        </div>
      </div>
    </section>
  );
}

const conceptTwoViews = [
  'Yellow quilted bootie corded into a black lugged outsole, front angle',
  'The bootie on its own, side view',
  'Dotted grip on the bottom of the bootie',
  'The outsole and cord on their own, from above',
  'Bootie and outsole together, from above',
  'Bootie and outsole together, side view',
  'The bootie on its own, from above',
  'The bootie on its own, from the front',
  'Rounded lugs on the bottom of the outsole',
  'Bootie and outsole together, back angle',
];

export function ConceptTwo() {
  return (
    <section className={`page-container ${styles.block}`}>
      <ConceptHeading title="CONCEPT 2" line="Corded outsole with puffer bootie" />
      <div className={styles.viewsTwo}>
        {conceptTwoViews.map((alt, i) => (
          <Photo key={alt} file={`concept-2-view-${i + 1}`} width={640} height={377} alt={alt} />
        ))}
      </div>
      <div className={styles.scenes}>
        <Photo file="concept-2-walking" width={1200} height={686} alt="Walking through a forest in the corded shoes" />
        <Photo file="concept-2-stuff-sack" width={1000} height={729} alt="Packing the bootie into a green stuff sack" />
        <Photo file="concept-2-tent" width={1200} height={687} alt="Wearing the booties inside a tent" />
        <Photo file="concept-2-pack" width={1200} height={689} alt="The outsole strapped to the outside of a backpack" />
      </div>
    </section>
  );
}
