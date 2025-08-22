import type { CSSProperties, ReactElement } from 'react';

interface ISongNameProps {
  album: string;
  align: 'center' | 'flex-start';
  name: string;
}

export const SongName = ({ album, align, name }: ISongNameProps): ReactElement => {
  const styles: CSSProperties = { alignItems: align };

  return (
    <div className="song-name" style={styles}>
      <p className="album">{album}</p>
      <p className="name">{name}</p>
    </div>
  );
};
