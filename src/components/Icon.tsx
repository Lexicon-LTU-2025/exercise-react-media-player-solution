import type { ReactElement } from 'react';

interface IIconProps {
  className?: string;
  fill?: true;
  size?: 'small' | 'large';
  variant: string;
}

export const Icon = ({ className, fill, size, variant }: IIconProps): ReactElement => {
  const classNames = ['material-symbols-outlined icon'];
  if (className) classNames.push(className);
  if (fill) classNames.push('fill');
  if (size) classNames.push('large');

  return <span className={classNames.join(' ')}>{variant}</span>;
};
