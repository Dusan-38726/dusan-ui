// Where a dropdown goes: the maths, apart from the component so it can be checked on its own.
// The menu opens under the thing that opened it (the anchor), or above it when there is no room below,
// and scrolls when neither side fits it.

export type Anchor = { x: number; y: number; w: number; h: number };

export type MenuPlacement = {
  // 'left' lines the menu up with the anchor's left edge, 'right' with its right edge
  left?: number;
  right?: number;
  top: number;
  width?: number;
  maxHeight: number;
};

export const MENU_GAP = 6;
export const MENU_MARGIN = 8;

export function placeMenu({
  anchor,
  align = 'left',
  width,
  menuHeight,
  layerWidth,
  layerHeight,
  topInset = 0,
  bottomInset = 0,
}: {
  anchor: Anchor;
  align?: 'left' | 'right';
  // the menu's own width; leave it out and the menu takes the width of what is in it
  width?: number;
  // how tall the menu would be with nothing cutting it short
  menuHeight: number;
  // the size of the layer the menu is drawn in (the screen, or a drawer)
  layerWidth: number;
  layerHeight: number;
  topInset?: number;
  bottomInset?: number;
}): MenuPlacement {
  const minTop = topInset + MENU_MARGIN;
  const maxBottom = layerHeight - bottomInset - MENU_MARGIN;
  const spaceBelow = maxBottom - (anchor.y + anchor.h + MENU_GAP);
  const spaceAbove = anchor.y - MENU_GAP - minTop;
  const below = menuHeight <= spaceBelow || spaceBelow >= spaceAbove;
  const available = Math.max(80, below ? spaceBelow : spaceAbove);
  const shown = Math.min(menuHeight, available);
  const top = below ? anchor.y + anchor.h + MENU_GAP : anchor.y - MENU_GAP - shown;
  if (width == null) {
    // no width to keep inside the layer: line up one edge and let the content decide
    return align === 'left'
      ? { left: Math.max(MENU_MARGIN, anchor.x), top, maxHeight: available }
      : { right: Math.max(MENU_MARGIN, layerWidth - (anchor.x + anchor.w)), top, maxHeight: available };
  }
  const w = Math.min(width, layerWidth - MENU_MARGIN * 2);
  const wanted = align === 'left' ? anchor.x : anchor.x + anchor.w - w;
  // lined up with the anchor's edge, then kept inside the layer on both sides
  return { left: Math.min(Math.max(MENU_MARGIN, wanted), layerWidth - w - MENU_MARGIN), top, width: w, maxHeight: available };
}
