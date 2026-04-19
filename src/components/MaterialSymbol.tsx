import type { CSSProperties } from 'react';

interface MaterialSymbolProps {
  icon: string;
  fill?: boolean;
  weight?: number;
  grade?: number;
  opticalSize?: number;
  className?: string;
  style?: CSSProperties;
}

export function MaterialSymbol({
  icon,
  fill = false,
  weight = 400,
  grade = 0,
  opticalSize = 24,
  className = '',
  style = {},
}: MaterialSymbolProps) {
  const fontVariationSettings = [
    fill ? `'FILL' 1` : `'FILL' 0`,
    `'wght' ${weight}`,
    `'GRAD' ${grade}`,
    `'opsz' ${opticalSize}`,
  ].join(', ');

  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontVariationSettings,
        ...style,
      }}
    >
      {icon}
    </span>
  );
}
