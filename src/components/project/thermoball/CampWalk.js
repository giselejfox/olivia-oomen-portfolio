import LoopingVideo from './LoopingVideo';

// The finished shoes walking past camp at dusk
const folder = '/img/thermoball-trek-modular';

export default function CampWalk() {
  return (
    <LoopingVideo
      laptopSrc={`${folder}/camp-walk-desktop.mp4`}
      phoneSrc={`${folder}/camp-walk-phone.mp4`}
      style={{
        display: 'block',
        width: '100%',
        aspectRatio: '16 / 9',
        objectFit: 'cover',
        background: `url(${folder}/camp-walk-still.webp) center / cover`,
      }}
      label="The finished yellow camp shoes walking over snow and rocks at dusk, with a glowing tent behind"
    />
  );
}
