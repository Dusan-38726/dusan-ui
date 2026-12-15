import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { DropdownMenuContent } from './DropdownMenu';
import { placeMenu, type Anchor } from './placeMenu';

// A menu that opens under something (shadcn/ui's DropdownMenu, the open-and-place part; the card and its rows
// are DropdownMenuContent and DropdownMenuItem). It floats over everything with a see-through scrim: a tap
// outside closes it. It opens under its anchor, above it when there is no room below, and scrolls when
// neither side fits it.
//
//   const menu = useMenuAnchor();
//   <Pressable ref={menu.ref} onPress={menu.open}>...</Pressable>
//   <DropdownMenu anchor={menu.anchor} onClose={menu.close} align="left" width={menu.anchor?.w}>
//     <DropdownMenuItem label="Rename" onPress={...} />
//   </DropdownMenu>
//
// `width`: the menu's width; leave it out and the menu is as wide as its content. `align`: which edge of the
// anchor it lines up with. `topInset` and `bottomInset`: room to keep clear (the status bar, the home bar).
// `presentation`: 'modal' draws it in its own layer above everything (the default); 'inline' draws it inside the
// view it is in, of size `layer`, for a drawer, where a position measured on the screen would be off.
// The card reads its colors from the theme, so draw it inside the app's ThemeProvider (a Modal keeps context).
export function DropdownMenu({
  anchor,
  onClose,
  align = 'left',
  width,
  topInset = 0,
  bottomInset = 0,
  presentation = 'modal',
  layer,
  estimatedHeight = 200,
  children,
}: {
  anchor: Anchor | null;
  onClose: () => void;
  align?: 'left' | 'right';
  width?: number;
  topInset?: number;
  bottomInset?: number;
  presentation?: 'modal' | 'inline';
  layer?: { width: number; height: number };
  estimatedHeight?: number;
  children: ReactNode;
}) {
  const window = useWindowDimensions();
  const [menuHeight, setMenuHeight] = useState(estimatedHeight);
  if (!anchor) return null;
  const size = presentation === 'inline' && layer ? layer : window;
  const place = placeMenu({ anchor, align, width, menuHeight, layerWidth: size.width, layerHeight: size.height, topInset, bottomInset });
  const { maxHeight, ...position } = place;
  const menu = (
    <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close menu">
      <DropdownMenuContent style={[{ position: 'absolute', minWidth: 0 }, position, { maxHeight }]}>
        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
          {/* measured without the card's own 12pt of padding, so a short menu is not cut off */}
          <View onLayout={(e) => setMenuHeight(e.nativeEvent.layout.height + 12)}>{children}</View>
        </ScrollView>
      </DropdownMenuContent>
    </Pressable>
  );
  if (presentation === 'inline') {
    return (
      <View style={[StyleSheet.absoluteFill, { zIndex: 100 }]} pointerEvents="box-none">
        {menu}
      </View>
    );
  }
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      {menu}
    </Modal>
  );
}

// Measures the thing that opens a menu. Give `ref` to its Pressable and `open` to its onPress; `anchor` is
// where it is on the screen once opened (null while closed), and goes to <DropdownMenu>.
export function useMenuAnchor() {
  const ref = useRef<ComponentRef<typeof Pressable>>(null);
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  return {
    ref,
    anchor,
    open: () => ref.current?.measureInWindow((x, y, w, h) => setAnchor({ x, y, w, h })),
    close: () => setAnchor(null),
  };
}
