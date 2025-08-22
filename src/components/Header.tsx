import type { ReactElement } from 'react';
import { Icon } from './Icon';

export const Header = (): ReactElement => {
  return (
    <header id="header" className="g-container">
      <Icon variant="arrow_back_ios" />
      <p>Playlist - Moody</p>
      <Icon variant="more_vert" />
    </header>
  );
};
