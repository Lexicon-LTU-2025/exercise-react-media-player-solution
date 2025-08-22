import type { ReactElement } from 'react';
import { Icon } from './Icon';
import { SongName } from './SongName';
import type { ISong } from '../data';

interface ISongMeta {
  song: ISong;
}

export const SongMeta = ({ song }: ISongMeta): ReactElement => {
  const { album, name } = song;

  return (
    <section id="song-meta">
      <Icon variant="add_circle" />
      <SongName album={album} align="center" name={name} />
      <Icon fill variant="favorite" />
    </section>
  );
};
