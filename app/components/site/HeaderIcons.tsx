/**
 * Header wishlist / cart glyphs as inline SVG. They used to be CSS masks (a
 * 56px PNG and a 1-unit-stroke SVG), which turned jagged once scaled down to
 * ~20px on 1024-1440 screens. Inline paths stay vector, and the stroke keeps
 * a constant 1.25px at every size, so the lines never thin out and alias.
 * Colour follows `currentColor`.
 */
type IconProps = { className?: string };

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const;

export function HeartIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden
      focusable="false"
      shapeRendering="geometricPrecision"
      className={className}
    >
      <path
        {...STROKE}
        d="M14.7233 24.2783C14.3267 24.4183 13.6733 24.4183 13.2767 24.2783C9.89333 23.1233 2.33333 18.305 2.33333 10.1383C2.33333 6.53333 5.23833 3.61667 8.82 3.61667C10.9433 3.61667 12.8217 4.64333 14 6.23C15.1783 4.64333 17.0683 3.61667 19.18 3.61667C22.7617 3.61667 25.6667 6.53333 25.6667 10.1383C25.6667 18.305 18.1067 23.1233 14.7233 24.2783Z"
      />
    </svg>
  );
}

/** Shopping bag with a "+" badge at the lower right (the old mask's shape). */
export function BagIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden
      focusable="false"
      shapeRendering="geometricPrecision"
      className={className}
    >
      {/* Handle */}
      <path {...STROKE} d="M10 9.5V7.75a4 4 0 0 1 8 0V9.5" />
      {/* Body, open where the badge overlaps its lower-right corner */}
      <path
        {...STROKE}
        d="M15.25 24.75H8.9a2.3 2.3 0 0 1-2.29-2.13L5.75 9.5h16.5l-.47 6.6"
      />
      {/* Badge */}
      <circle {...STROKE} cx="20.75" cy="21.5" r="4.25" />
      <path {...STROKE} d="M20.75 19.5v4M18.75 21.5h4" />
    </svg>
  );
}
