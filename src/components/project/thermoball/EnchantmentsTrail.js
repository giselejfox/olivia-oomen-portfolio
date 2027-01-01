import LoopingVideo from './LoopingVideo';
import styles from './Enchantments.module.css';

// The Enchantments trail animation: horizontal on laptops, vertical on phones
const folder = '/img/thermoball-trek-modular';

export default function EnchantmentsTrail() {
  return (
    <LoopingVideo
      laptopSrc={`${folder}/enchantments-trail-desktop.mp4`}
      phoneSrc={`${folder}/enchantments-trail-phone.mp4`}
      className={styles.trail}
      style={{
        '--still-horizontal': `url(${folder}/enchantments-horizontal.webp)`,
        '--still-vertical': `url(${folder}/enchantments-vertical.webp)`,
      }}
      label="Animated trail map of The Enchantments from Stuart / Colchuck Trailhead to Snow Lake Trailhead, with a key for hiking boot, camp sandal, and tent socks, over a photo of two backpackers at a lit tent"
    />
  );
}
