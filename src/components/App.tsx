import { useState } from 'react';
import { songs, type ISong } from '../data';
import { Header } from './Header';
import { Player } from './Player';
import { Playlist } from './Playlist';

export const App = () => {
  const [selectedSong, setSelectedSong] = useState<ISong>(songs[3]);

  const playSong = (id: string) => {
    setSelectedSong(songs.find((s) => s.id === id)!);
  };

  return (
    <>
      <Header />
      <main id="main">
        <Playlist playSong={playSong} selectedSong={selectedSong} songs={songs} />
        <Player selectedSong={selectedSong} />
      </main>
    </>
  );
};
