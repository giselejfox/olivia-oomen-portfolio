const folder = '/img/onsight/prototype';

export const features = [
  { id: 'cinch-top', title: 'Drawstring cinch top', text: 'Opens wide for easy access, then pulls closed with one drawstring.', alt: 'Arm reaching into the open orange top of the pack' },
  { id: 'daisy-chain', title: 'Daisy chain webbing', text: 'Bartacked loops run down the pack for clipping gear to the outside.', alt: 'Green webbing with a blue cord looped through it' },
  { id: 'side-pocket', title: 'Side pocket', text: 'Room for a light jacket, without opening the main pack.', alt: 'Hands tucking a grey jacket into the side of the pack' },
  { id: 'rope-straps', title: 'Side compression straps', text: 'Tighten down to hold a rope against the pack.', alt: 'Hands tightening a blue strap over a green rope' },
  { id: 'strap-pocket', title: 'Shoulder strap pockets', text: 'Zip pockets keep a phone and snacks close at hand.', alt: 'Hand sliding a phone into a shoulder strap pocket' },
  { id: 'clip-inside', title: 'Removable camera bag', text: 'Clips inside the pack when the camera is put away.', alt: 'Camera bag clipped inside the open pack, under a helmet' },
  { id: 'lid-mesh', title: 'Pocket in the lid', text: 'A mesh pocket inside the camera bag lid holds small items, and velcro keeps it shut.', alt: 'Fingers opening the mesh pocket in the camera bag lid' },
  { id: 'bungee', title: 'Bungee camera leash', text: 'Screws into the camera’s tripod thread, so a dropped camera stays attached.', alt: 'Climber holding out a camera attached to the pack by a blue bungee' },
].map((feature) => ({ ...feature, src: `${folder}/${feature.id}.jpg` }));

export const carryModes = [
  {
    id: 'approach',
    title: 'On the approach: in front',
    text: 'The camera bag sits on the chest, so it can be opened while walking.',
    photo: { src: `${folder}/approach-front.jpg`, alt: 'Climber hiking over boulders with the camera bag on their chest' },
    detail: { src: `${folder}/approach-open.jpg`, alt: 'Climber opening the camera bag on their chest' },
  },
  {
    id: 'climb',
    title: 'On the climb: on the side',
    text: 'The bag moves to the side, clear of the wall and still in reach.',
    photo: { src: `${folder}/climb-side.jpg`, alt: 'Climber on the wall with the camera bag at their side' },
    detail: { src: `${folder}/climb-reach.jpg`, alt: 'Camera bag hanging at the climber’s side, seen from above' },
  },
];

export const moments = [
  { id: 'hike', size: [2000, 1333], title: 'Hike in', text: 'The rope straps to the outside of the pack.', alt: 'Hiker crossing a boulder field with a rope on their pack' },
  { id: 'gear-up', size: [1200, 1800], title: 'Gear up', text: 'The pack sits above a full rack on the harness.', alt: 'Climber at the base of the wall handling a rope' },
  { id: 'reach', size: [1200, 1800], title: 'Reach', text: 'The camera comes out without taking the pack off.', alt: 'Climber reaching back to the camera bag at their side' },
  { id: 'shoot', size: [1200, 1800], title: 'Shoot', text: 'The leash stays clipped to the camera.', alt: 'Climber on the wall holding out a camera on a blue leash' },
  { id: 'rest', size: [1200, 1800], title: 'Rest', text: 'The pack comes off and hangs on the wall.', alt: 'Climber on the wall with the pack hanging beside them' },
].map((moment) => ({ ...moment, src: `${folder}/${moment.id}.jpg` }));
