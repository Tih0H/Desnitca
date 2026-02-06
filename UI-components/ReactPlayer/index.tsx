import styles from './styles.module.scss';
import dynamic from 'next/dynamic';
import { PreviewButton } from '@/shared/svg'

interface VideoProps {
  link: string;
}

const ReactPlayer = ({ link }: VideoProps) => {
  const Player = dynamic(() => import('react-player'), { ssr: false });

  return (
    <Player
      light
      className={styles.player}
      url={link}
      playIcon={
        <button className={styles.player__play}>
          <PreviewButton className={styles.player__icon} stroke="inherit" fill="inherit" />
        </button>
      }
      width="100%"
      height="100%"
      playing
    />
  );

}

export default ReactPlayer;
