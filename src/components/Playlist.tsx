import type { ReactElement } from 'react';
import { Song } from './Song';
import type { ISong } from '../data';

interface IPlayListProps {
  playSong: (id: string) => void;
  selectedSong: ISong;
  songs: ISong[];
}

export const Playlist = ({ playSong, selectedSong, songs }: IPlayListProps): ReactElement => {
  return (
    <section id="playlist">
      {songs.map((s) => (
        <Song key={s.id} playSong={playSong} selectedSong={selectedSong} song={s} />
      ))}
    </section>
  );
};
