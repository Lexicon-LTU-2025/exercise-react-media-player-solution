import { useState, type ReactElement } from 'react';
import { SongCover } from './SongCover';
import { SongMeta } from './SongMeta';
import { SongTimeline } from './SongTimeline';
import { SongActions } from './SongActions';
import type { ISong } from '../data';

interface IPlayerProps {
  selectedSong: ISong;
}

export const Player = ({ selectedSong }: IPlayerProps): ReactElement => {
  const { albumCover, duration } = selectedSong;

  const [currentTime, setCurrentTime] = useState(0);

  return (
    <section id="player" className="g-container">
      <SongCover cover={albumCover} />
      <SongMeta song={selectedSong} />
      <SongTimeline currentTime={currentTime} duration={duration} />
      <SongActions />
    </section>
  );
};
