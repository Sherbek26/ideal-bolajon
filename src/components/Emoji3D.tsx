import { emoji } from '@/lib/asset';

type Props = { name: string; size?: number; className?: string; style?: React.CSSProperties };

/** 3D (Fluent, clay uslubidagi) illyustratsiya */
export function Emoji3D({ name, size = 72, className = '', style }: Props) {
  return (
    <img src={emoji(name)} width={size} height={size} alt="" draggable={false}
      className={`emoji3d ${className}`} style={{ width: size, height: size, ...style }} />
  );
}
