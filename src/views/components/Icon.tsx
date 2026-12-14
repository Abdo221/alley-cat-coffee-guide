import { ICON_SHAPES } from './iconShapes';

/** Draws an icon by name. A name the app does not know shows a small dot instead of breaking. */
export function Icon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_SHAPES[name] ?? ICON_SHAPES.dot}
    </svg>
  );
}
