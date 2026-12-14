import type { ReactNode } from 'react';

/**
 * Line icons, drawn in the current text colour. The menu data refers to them by name,
 * so a new icon for the menu is one more entry here.
 */
export const ICON_SHAPES: Record<string, ReactNode> = {
  back: <path d="M15 6l-6 6 6 6" />,
  forward: <path d="M9 6l6 6-6 6" />,
  dot: <circle cx="12" cy="12" r="3" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  bulb: <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />,
  cup: <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v2M12 3v2" />,
  'black-coffee': <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M4 12h12" />,
  'milk-coffee': (
    <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M10 15.5l-1.6-1.5a1 1 0 0 1 1.6-1.2 1 1 0 0 1 1.6 1.2z" />
  ),
  tonic: (
    <>
      <path d="M7 3h10l-1.5 17a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zM7.6 9h8.8" />
      <circle cx="11" cy="13" r=".8" />
      <circle cx="13.5" cy="16" r=".8" />
    </>
  ),
  'espresso-cup': <path d="M8 14h7v2a3.5 3.5 0 0 1-7 0zM15 14.6h.8a1.6 1.6 0 0 1 0 3.2H15M6 21h11" />,
  'filter-cup': <path d="M6 7h10v10a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM16 9.5h1.5a2.5 2.5 0 0 1 0 5H16M9 5c0-1 1-1 1-2M12 5c0-1 1-1 1-2" />,
  iced: <path d="M6 5h12l-1.6 14.2A2 2 0 0 1 14.4 21H9.6a2 2 0 0 1-2-1.8zM9 11h3v3H9zM13 14h2.5v2.5H13zM14 5l2-3" />,
  leaf: <path d="M5 19c9 0 14-6 14-14C10 5 5 10 5 19zM5 19l8-8" />,
  bottle: <path d="M10 2h4M10 2v4L8 9v11a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9l-2-3V2M8 13h8" />,
  citrus: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7" />
    </>
  ),
  nut: <path d="M12 3c5 0 8 4 8 9s-3 9-8 9-8-4-8-9 3-9 8-9zM12 3.5v17M8 9c1.5 1 1.5 3 0 4M16 9c-1.5 1-1.5 3 0 4" />,
  peach: (
    <path d="M12 7c-4.5-2.5-9 1-8.4 6.3C4.2 17.8 7.6 21 12 21s7.8-3.2 8.4-7.7C21 8 16.5 4.5 12 7zM12 7c-1.2 3.5-1.2 9 0 14M12.5 6.5c1-3 4-3.6 5.8-3-.6 2.4-3 3.6-5.8 3z" />
  ),
  candy: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M7.5 12L3 9v6zM16.5 12L21 9v6z" />
    </>
  ),
};
