import type { ReactElement } from 'react';

interface ISongCoverProps {
  cover: string;
}

export const SongCover = ({ cover }: ISongCoverProps): ReactElement => {
  return (
    <section id="song-cover">
      <img src={cover} alt="" />
    </section>
  );
};
