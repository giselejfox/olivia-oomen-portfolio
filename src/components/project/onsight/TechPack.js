import Image from 'next/image';
import styles from './TechPack.module.css';

// The tech pack sheets, with their callouts as real text
const folder = '/img/onsight/tech-pack';

// Callouts are placed on a canvas 1800 units wide. x and y are the point on the drawing,
// and labelY is the height of the label beside it.
const products = [
  {
    id: 'pack',
    title: 'Main pack',
    alt: 'Technical drawing of the main pack from the back, showing the harness',
    canvasHeight: 1060,
    drawing: { x: 488, y: 8, width: 825, height: 1044 },
    callouts: [
      { side: 'left', x: 853, y: 52, labelY: 52, name: 'Haul handle', text: 'Webbing enters seam at an angle. 9cm span, 15.5cm finished length.' },
      { side: 'left', x: 712, y: 244, labelY: 300, name: 'Mesh back panel', text: 'Patterned mesh increasing air ventilation and wicking.' },
      { side: 'left', x: 883, y: 774, labelY: 830, name: 'Zipper pockets', text: 'Mesh pockets on both shoulder straps to store phone, snacks, etc.' },
      { side: 'right', x: 969, y: 87, labelY: 30, name: 'Shoulder strap mesh', text: 'Layered mesh provides comfort at neck area.' },
      { side: 'right', x: 1120, y: 197, labelY: 230, name: 'Accessory strap', text: 'Small strap on both shoulder straps for hanging sunglasses and gloves.' },
      { side: 'right', x: 958, y: 297, labelY: 440, name: 'Removable straps', text: 'Sternum strap is removable.' },
      { side: 'right', x: 1021, y: 679, labelY: 740, name: 'Daisy chain webbing', text: 'Webbing with bartack stitching on both shoulder straps.' },
    ],
    viewRows: [
      [{ id: 'pack-front', type: 'svg', label: 'Front view', size: [486, 891] }, { id: 'pack-right', label: 'Right side view', size: [823, 901] }],
      [{ id: 'pack-left', label: 'Left side view', size: [879, 974] }, { id: 'pack-back', label: 'Back view', size: [490, 944] }],
    ],
  },
  {
    id: 'bag',
    title: 'Camera bag',
    alt: 'Technical drawing of the open camera bag with its strap and bungee cord',
    canvasHeight: 760,
    drawing: { x: 386, y: 8, width: 1027, height: 734 },
    callouts: [
      { side: 'left', x: 706, y: 59, labelY: 30, name: 'Hook and loop', text: 'Loop tape (softer side here).' },
      { side: 'left', x: 406, y: 250, labelY: 210, name: 'Triangle gatekeeper' },
      { side: 'left', x: 706, y: 395, labelY: 450, name: 'Adjustable strap', text: 'Ladderlock.' },
      { side: 'left', x: 881, y: 627, labelY: 650, name: 'Daisy chain webbing', text: 'Webbing with bartack stitching.' },
      { side: 'right', x: 1043, y: 201, labelY: 30, name: 'Mesh pocket', text: 'Coil zipper with zipper garage.' },
      { side: 'right', x: 1192, y: 290, labelY: 170, name: 'Hook and loop', text: 'Hook tape.' },
      { side: 'right', x: 1335, y: 250, labelY: 320, name: 'Bungee cord', text: 'Fabric sleeve bungee.' },
      { side: 'right', x: 1273, y: 697, labelY: 650, name: 'Camera mount', text: 'Threaded screw mount on D-ring.' },
    ],
    viewRows: [
      [{ id: 'bag-front', type: 'svg', label: 'Front view', size: [546, 600] }, { id: 'bag-right', label: 'Right view', size: [656, 624] }],
      [{ id: 'bag-left', label: 'Left view', size: [870, 627] }, { id: 'bag-top', label: 'Top view', size: [578, 762] }],
    ],
  },
];

const ratio = ({ size }) => size[0] / size[1];

function Product({ id, title, alt, canvasHeight, drawing, callouts, viewRows }) {
  const across = (value) => `${(value / 1800) * 100}%`;
  const down = (value) => `${(value / canvasHeight) * 100}%`;

  return (
    <div className={styles.product}>
      <h3>{title}</h3>
      <div className={styles.features} style={{ '--canvas': `1800 / ${canvasHeight}` }}>
        <Image
          className={styles.drawing}
          style={{ '--x': across(drawing.x), '--y': down(drawing.y), '--width': across(drawing.width) }}
          src={`${folder}/${id}.webp`}
          alt={alt}
          width={drawing.width}
          height={drawing.height}
          unoptimized
        />
        <svg className={styles.lines} viewBox={`0 0 1800 ${canvasHeight}`} aria-hidden="true">
          {callouts.map(({ side, x, y, labelY }) => (
            <g key={`${x}-${y}`}>
              <line x1={side === 'left' ? 372 : 1428} y1={labelY} x2={x} y2={y} />
              <circle cx={x} cy={y} r="6" />
            </g>
          ))}
        </svg>
        <ul className={styles.callouts}>
          {callouts.map(({ side, x, y, labelY, name, text }) => (
            <li key={`${x}-${y}`} className={styles[side]} style={{ '--y': down(labelY) }}>
              <strong>{name}</strong>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.views}>
        {viewRows.map((row) => (
          <div key={row[0].id} style={{ '--ratio': row.reduce((sum, view) => sum + ratio(view), 0) }}>
            {row.map((view) => (
              <figure key={view.id} style={{ '--ratio': ratio(view) }}>
                <Image
                  src={`${folder}/${view.id}.${view.type ?? 'webp'}`}
                  alt={`${title}, ${view.label.toLowerCase()}`}
                  width={view.size[0]}
                  height={view.size[1]}
                  unoptimized
                />
                <figcaption>{view.label}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechPack() {
  return (
    <div className={`page-container ${styles.techPack}`}>
      {products.map((product) => <Product key={product.id} {...product} />)}
      <p>Tolerance for all dimensions unless otherwise noted: ± 3mm</p>
    </div>
  );
}
