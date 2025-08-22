import type { ReactElement } from 'react';
import { Icon } from './Icon';

export const SongActions = (): ReactElement => {
  return (
    <section id="song-actions">
      <Icon variant="repeat" />
      <div className="center-buttons">
        <Icon fill variant="fast_rewind" />
        <Icon fill size="large" variant="play_circle" />
        <Icon fill variant="fast_forward" />
      </div>
      <Icon variant="shuffle" />
    </section>
  );
};
