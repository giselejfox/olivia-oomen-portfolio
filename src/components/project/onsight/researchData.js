const folder = '/img/onsight/research';

// Widths are relative to the other products in the same row
export const harnessGroups = [
  {
    unit: 11.9,
    words: ['Shoulder straps', 'Shoulder accessories'],
    products: [
      { id: 'wide-straps', width: 0.756, size: [680, 900], label: 'Wide straps and hip belt', alt: 'Olive camera pack seen from the straps side' },
      { id: 'strap-pockets', width: 0.732, size: [659, 900], label: 'Pockets built into the straps', alt: 'Black pack with a bottle and a phone in its strap pockets' },
      { id: 'slim-straps', width: 0.851, size: [171, 201], label: 'Slim straps, one chest strap', alt: 'Light grey pack with slim black straps' },
      { id: 'vest-straps', width: 0.676, size: [144, 213], label: 'Vest-style straps, two chest straps', alt: 'Green pack with wide vest-style straps' },
      { id: 'card-pocket', width: 1.0, size: [280, 280], label: 'Card pocket in the strap', alt: 'Hand sliding a card into a shoulder strap pocket' },
      { id: 'radio-pocket', width: 0.793, size: [222, 280], label: 'Mesh radio pocket', alt: 'Radio in a mesh pocket on a shoulder strap' },
      { id: 'strap-pouch', width: 1.0, size: [280, 280], label: 'Pouch high on the strap', alt: 'Pouch on the shoulder strap of a person in a yellow jacket' },
    ],
  },
  {
    unit: 9.5,
    words: ['Side opening', 'Camera carry', 'Opening back'],
    products: [
      { id: 'hip-pack-slides', width: 0.972, size: [315, 324], label: 'Hip pack slides out of the side', alt: 'Grey pack with a camera pouch pulled out of its side' },
      { id: 'hip-pack-rotates', width: 0.932, size: [341, 366], label: 'Hip pack rotates to the front', alt: 'Blue pack with its hip pack swung around to the front' },
      { id: 'side-zip', width: 1.068, size: [330, 309], label: 'Side zip opens to the main pocket', alt: 'Black pack unzipped at the side with crampons inside' },
      { id: 'chest-pouch', width: 1.0, size: [278, 278], label: 'Pouch on the chest', alt: 'Camo pouch worn on the chest' },
      { id: 'clipped-camera', width: 1.0, size: [278, 278], label: 'Camera clipped to both straps', alt: 'Camera hanging from both shoulder straps' },
      { id: 'chest-mount', width: 1.0, size: [278, 278], label: 'Camera mounted on the chest', alt: 'Chest harness holding a camera' },
      { id: 'back-panel', width: 1.041, size: [303, 291], label: 'Full back panel', alt: 'Navy pack seen from its back panel' },
      { id: 'back-opens', width: 0.616, size: [554, 900], label: 'Back panel opens up', alt: 'Green pack with its back panel open to cameras and lenses' },
      { id: 'mesh-back', width: 0.809, size: [246, 304], label: 'Mesh back panel', alt: 'Grey and green pack seen from its back panel' },
    ],
  },
].map((group) => ({
  ...group,
  products: group.products.map((product) => ({ ...product, src: `${folder}/harness-${product.id}.webp` })),
}));

export const harnessMatches = {
  'Shoulder straps': ['wide-straps', 'strap-pockets', 'slim-straps', 'vest-straps'],
  'Shoulder accessories': ['strap-pockets', 'card-pocket', 'radio-pocket', 'strap-pouch'],
  'Side opening': ['hip-pack-slides', 'hip-pack-rotates', 'side-zip'],
  'Camera carry': ['chest-pouch', 'clipped-camera', 'chest-mount'],
  'Opening back': ['back-panel', 'back-opens', 'mesh-back'],
};

// Photos are trimmed to the pack, so each one shows whole and lines up with its text
export const packs = [
  { id: 'shimoda', photo: [778, 900], brand: 'Shimoda', name: 'Explore V2 25L', price: '$320 - $410', size: '25L, 4.5 lbs', pro: 'Highly customizable', con: 'No water bottle pocket' },
  { id: 'f-stop', photo: [673, 900], brand: 'F-Stop', name: 'Tilopa DuraDiamond', price: '$500', size: '50L, 4.2 lbs', pro: 'Waterproof, with wide back access', con: 'No water bottle pockets' },
  { id: 'moment', photo: [256, 472], brand: 'Moment', name: 'Strohl Mountain Light 45L', price: '$250', size: '45L, 2.7 lbs', pro: 'Extremely light and fully waterproof', con: 'Camera insert sold separately' },
  { id: 'thule', photo: [243, 353], brand: 'Thule', name: 'Covert Camera Backpack', price: '$320', size: '32L, 4.7 lbs', pro: 'Roll-up top for quick access', con: 'Uncomfortable on long hikes' },
  { id: 'lowepro', photo: [524, 900], brand: 'Lowepro', name: 'Flipside Trek BP 450 AW', price: '$290', size: '40L, 3.7 lbs', pro: 'Comfortable waist harness', con: 'Bulky and not waterproof' },
  { id: 'atlas', photo: [253, 353], brand: 'Atlas Packs', name: 'Adventure Pack', price: '$465', size: '60L, 6 lbs', pro: 'Compresses to fit the load', con: 'Heavy, no side access' },
].map((pack) => ({ ...pack, src: `${folder}/audit-${pack.id}.webp` }));

export const packMatches = {
  'Removable camera insert': ['shimoda', 'f-stop', 'moment', 'thule'],
  'Back panel access': ['f-stop', 'thule', 'lowepro'],
  'Water bottle pocket': ['thule', 'lowepro', 'atlas'],
  Waterproof: ['f-stop', 'moment'],
  'Attachment points': ['moment', 'lowepro', 'atlas'],
};
