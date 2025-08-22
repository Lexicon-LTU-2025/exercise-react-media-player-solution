import type { ReactElement } from 'react';
import { SongCover } from './SongCover';
import { SongName } from './SongName';
import { Icon } from './Icon';
import type { ISong } from '../data';

interface ISongProps {
  playSong: (id: string) => void;
  selectedSong: ISong;
  song: ISong;
}

export const Song = ({ playSong, selectedSong, song }: ISongProps): ReactElement => {
  const { album, albumCover, id, name } = song;
  const isPlaying = selectedSong === song;

  return (
    <article className="song g-container" onClick={() => playSong(id)}>
      <SongCover cover={albumCover} />
      <SongName album={album} align="flex-start" name={name} />
      <Icon className="icon" fill variant={isPlaying ? 'pause' : 'play_circle'} />
    </article>
  );
};
