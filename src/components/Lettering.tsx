interface Props {
  viewBox: string;
  paths: readonly string[];
  underline?: string;
  /** When set, the paths are pen strokes of this width. Otherwise they are filled shapes. */
  strokeWidth?: number;
  /** Fill the box exactly, as the template's proportions require. */
  stretch?: boolean;
}

/** Decorative vector lettering. The accessible text is provided by the parent. */
export function Lettering({ viewBox, paths, underline, strokeWidth, stretch }: Props) {
  const pen = strokeWidth
    ? ({ fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' } as const)
    : undefined;
  return (
    <svg viewBox={viewBox} preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'} focusable="false" aria-hidden="true">
      <g {...pen}>
        {paths.map((d, i) => <path className="glyph" d={d} key={i} />)}
        {underline && <path d={underline} />}
      </g>
    </svg>
  );
}
