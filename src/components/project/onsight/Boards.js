import Image from 'next/image';
import styles from './Boards.module.css';

// The mood board and the sketch and prototype boards, cut into separate pictures, with their labels as real text
const folder = '/img/onsight/boards';

const colors = ['#fe982c', '#006bff', '#a1bf21', '#e5e3e4', '#7e7b76', '#1c1c1c'];

// Each row's photos share one height, with the colors running between the first two rows
const moodRows = [
  [
    { id: 'pack', size: [344, 446], alt: 'Black climbing pack laid out with carabiners and gloves' },
    { id: 'materials', size: [686, 292], alt: 'Orange zipper, lime webbing and blue cord on black fabric' },
    { id: 'climbers', size: [344, 357], alt: 'Climbers on a steep rocky ridge' },
  ],
  [
    { id: 'buckle', size: [344, 402], alt: 'Black buckle and blue hose on white fabric' },
    { id: 'harness', size: [342, 241], alt: 'Black harness straps with an orange buckle' },
    { id: 'pouch', size: [344, 401], alt: 'Open white pouch with a green lining' },
    { id: 'zippers', size: [317, 356], alt: 'Black zippers on white grid fabric' },
    { id: 'daisy', size: [169, 268], alt: 'Grey daisy chain webbing on black fabric' },
  ],
  [
    { id: 'cinch', size: [341, 241], alt: 'Blue cinch top on a white pack' },
    { id: 'lacing', size: [317, 243], alt: 'Black cord laced across a white pack' },
    { id: 'canvas', size: [514, 268], alt: 'Pale canvas pack with blue details' },
    { id: 'carabiner', size: [276, 203], alt: 'Orange carabiner on white fabric' },
  ],
];

// The only ideation sketch with a large original, so it is the big one
const largeSketch = { id: 'sketch-3', size: [340, 265], alt: 'Hand sketch of a climbing pack with a camera stabilizer' };

// Keep these small: the files have no more detail than this
const sketches = [
  { id: 'sketch-1', size: [357, 279], alt: 'Hand sketch of a pack with easy access organization' },
  { id: 'sketch-2', size: [354, 270], alt: 'Hand sketch of a weight distributing photo vest' },
  { id: 'sketch-4', size: [355, 241], alt: 'Hand sketch of a pack with a hip belt attachment and a back compartment' },
  { id: 'sketch-5', size: [377, 266], alt: 'Hand sketch of a pack with a removable camera bag' },
  { id: 'sketch-6', size: [364, 283], alt: 'Hand sketch of a roll-top pack with a vented harness' },
  { id: 'sketch-7', size: [345, 268], alt: 'Hand sketch of a drawstring pack with a movable camera holder' },
  { id: 'sketch-8', size: [375, 254], alt: 'Hand sketch of a pack with a top camera compartment' },
  { id: 'sketch-9', size: [365, 235], alt: 'Hand sketch of a pack with a mesh harness and a camera door' },
];

// In order, one row each: paper, trial materials, then the final materials
const prototypeRows = [
  [
    {
      photos: [
        { id: 1, size: [1400, 1076], alt: 'White paper shoulder straps on a dress form' },
        { id: 2, size: [1400, 1076], alt: 'Card shoulder straps with two chest straps on a dress form' },
        { id: 3, size: [1400, 1073], alt: 'Paper pack on a dress form with a foam camera at its side' },
      ],
      text: 'Paper prototypes to visualize general pack design',
    },
  ],
  [
    {
      photos: [
        { id: 8, size: [1000, 1333], alt: 'Full-size paper pack standing open on a workshop table' },
        { id: 9, size: [1000, 1333], alt: 'The same paper pack with its top folded over' },
      ],
      text: 'Full-size paper pack, open and with the top folded over',
    },
    { photos: [{ id: 4, size: [1000, 1647], alt: 'Pink foam camera model beside the real camera and paper pattern pieces' }], text: 'Foam model to understand camera size and constraints' },
    { photos: [{ id: 5, size: [294, 481], alt: 'Camouflage fabric pack with a daisy chain down the middle' }], text: 'Side accessibility and daisy chain layout' },
    { photos: [{ id: 6, size: [295, 481], alt: 'White muslin shoulder strap pieces' }], text: 'Muslin prototype to finalize construction steps' },
    { photos: [{ id: 7, size: [292, 481], alt: 'Mesh pocket with an orange zipper' }], text: 'Integrating a pocket into the camera case lid' },
  ],
  [
    {
      photos: [
        { id: 16, size: [1200, 1600], alt: 'A matching pair of black shoulder straps laid out on a table' },
        { id: 12, size: [1200, 1600], alt: 'The same straps with green webbing, orange zippers and a chest strap added' },
        { id: 13, size: [1000, 1333], alt: 'Sewn shoulder straps on a dress form' },
      ],
      text: 'Shoulder straps in the final materials, from sewn pieces to fitting',
    },
    {
      photos: [{ id: 15, size: [1600, 2119], alt: 'The finished pack and camera bag on display with a helmet, a camera and a project card' }],
      text: 'The finished pack on display',
    },
  ],
];

// One row for each part. Widths are for a laptop, and follow how strong each sketch is and how much detail its file has.
const concepts = [
  {
    label: 'Shoulder straps and harness',
    pictures: [
      { id: 'concept-back-panels', width: 374, size: [1400, 1123], alt: 'Eight back panel padding layouts drawn on a climber' },
      { id: 'concept-straps', width: 378, size: [1400, 1110], alt: 'Three shoulder strap ideas drawn from outside and inside, with notes on loops, pockets and buckles' },
      { id: 'more-harness-1', width: 255, size: [336, 252], alt: 'Six shoulder strap designs in black, grey and green' },
      { id: 'more-harness-2', width: 207, size: [273, 252], alt: 'Pencil sketches of shoulder strap and back panel padding' },
    ],
  },
  {
    label: 'Camera bag',
    pictures: [
      { id: 'concept-chest', width: 390, size: [1400, 1023], alt: 'Camera bag attached to the shoulder strap, with notes on daisy chains, an elastic band and pockets' },
      { id: 'more-camera-bag-1', width: 486, size: [559, 294], alt: 'Pencil sketches of camera bag shapes, lids and openings' },
      { id: 'more-camera-bag-2', width: 180, size: [197, 156], alt: 'Pencil sketch of ways to attach the camera bag' },
      { id: 'concept-buckle', width: 160, size: [1400, 1043], alt: 'Camera bag with side buckles and a velcro flap' },
    ],
  },
  {
    label: 'Main pack',
    pictures: [
      { id: 'more-pack-1', width: 678, size: [969, 314], alt: 'Pencil sketches of pack shapes, openings and pockets, with the chosen ideas circled in blue' },
      { id: 'more-pack-2', width: 117, size: [167, 314], alt: 'Pack sketches with notes on buckles, daisy chains and side straps' },
      { id: 'concept-colors', width: 453, size: [1400, 588], alt: 'The pack in eight color combinations' },
    ],
  },
];

// A picture that keeps its own shape
function Picture({ id, width, size, alt }) {
  return (
    <div style={{ '--width': width, '--ratio': size[0] / size[1] }}>
      <Image src={`${folder}/${id}.webp`} alt={alt} width={size[0]} height={size[1]} unoptimized />
    </div>
  );
}

export function OnsightMoodBoard() {
  const [first, ...rest] = moodRows.map((row) => (
    <div key={row[0].id} className={styles.moodRow}>
      {row.map(({ id, size, alt }) => (
        <div key={id} className={styles[id]} style={{ '--ratio': size[0] / size[1] }}>
          <Image src={`${folder}/mood-${id}.webp`} alt={alt} width={size[0]} height={size[1]} unoptimized />
        </div>
      ))}
    </div>
  ));

  return (
    <section className={styles.section} aria-labelledby="mood-title">
      <div className="page-container">
        <h2 id="mood-title" className={`section-header ${styles.title}`}>MOOD BOARD</h2>
        <div className={styles.mood}>
          {first}
          <div className={styles.colors} aria-hidden="true">
            {colors.map((color) => <span key={color} style={{ background: color }} />)}
          </div>
          {rest}
        </div>
      </div>
    </section>
  );
}

export function InitialIdeation() {
  return (
    <section className={styles.section} aria-labelledby="ideation-title">
      <h2 id="ideation-title" className={`page-container section-header ${styles.title}`}>INITIAL IDEATION</h2>
      <div className={`page-container ${styles.sketches}`}>
        <Picture {...largeSketch} />
        <div className={styles.smallSketches}>
          {sketches.map((sketch) => <Picture key={sketch.id} {...sketch} />)}
        </div>
      </div>
    </section>
  );
}

export function Prototyping() {
  return (
    <section className={`page-container ${styles.section}`} aria-labelledby="prototyping-title">
      <h2 id="prototyping-title" className={`section-header ${styles.title}`}>PROTOTYPING</h2>
      <div className={styles.prototypes}>
        {prototypeRows.map((row) => (
          <div key={row[0].text} className={styles.prototypeRow}>
            {row.map(({ photos, text }) => {
              const ratio = photos.reduce((sum, { size }) => sum + size[0] / size[1], 0);
              return (
                <figure key={text} style={{ '--ratio': ratio, '--gaps': photos.length - 1 }}>
                  <div>
                    {photos.map(({ id, size, alt }) => (
                      <Image
                        key={id}
                        src={`${folder}/proto-${id}.webp`}
                        alt={alt}
                        width={size[0]}
                        height={size[1]}
                        unoptimized
                        style={{ flexGrow: (100 * size[0]) / size[1] }}
                      />
                    ))}
                  </div>
                  <figcaption>{text}</figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

export function RefinedConcepts() {
  return (
    <section className={`page-container ${styles.section}`} aria-labelledby="concepts-title">
      <h2 id="concepts-title" className={`section-header ${styles.title}`}>CONCEPT REFINEMENT</h2>
      {concepts.map(({ label, pictures }) => (
        <div key={label} className={styles.concept}>
          <h3>{label}</h3>
          <div className={styles.conceptRow}>
            {pictures.map((picture) => <Picture key={picture.id} {...picture} />)}
          </div>
        </div>
      ))}
    </section>
  );
}
