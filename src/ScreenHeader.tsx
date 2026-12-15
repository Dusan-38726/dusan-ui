import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { rgbOf } from './color';
import { useTheme } from './theme';

// The top of a screen: it floats over the content, which scrolls under it (pad the content by the header's
// height, from `onHeightChange`). A row of `left` and `right` slots (a name pill and a round button), a
// centered `title` (or `titleSlot`), and `bottom` under the row (a strip of tabs). By default the background
// fades from the screen color (`background`) at the top into nothing where the content starts, with no line;
// `fade={false}` draws nothing behind it, and `background` draws something else (glass).
//   top          the room above the row (the status bar's height)
//   rowHeight    the row's height, 44
//   paddingBottom  room under everything, 8
//   titleInset   keeps a long title clear of the slots on both sides
//   contentTop   moves the row down without moving the fade; containerStyle is for a line along the foot
//   passThrough  touches on the empty parts of the header go to the content under it (a header with nothing
//                behind it, over a list that scrolls under)
// How far the fade reaches below the header, so what sits at its foot (tabs) is not on the thinnest part.
const FADE_EXTRA = 16;

export function ScreenHeader({
  left,
  title,
  titleSlot,
  right,
  bottom,
  top = 0,
  rowHeight = 44,
  paddingBottom = 8,
  titleInset = 0,
  fade = true,
  background,
  contentTop = 0,
  containerStyle,
  passThrough,
  onHeightChange,
}: {
  left?: ReactNode;
  title?: string;
  titleSlot?: ReactNode;
  right?: ReactNode;
  bottom?: ReactNode;
  top?: number;
  rowHeight?: number;
  paddingBottom?: number;
  titleInset?: number;
  fade?: boolean;
  background?: ReactNode;
  contentTop?: number;
  containerStyle?: StyleProp<ViewStyle>;
  passThrough?: boolean;
  onHeightChange?: (height: number) => void;
}) {
  const theme = useTheme();
  const rgb = rgbOf(theme.background);
  const image = `linear-gradient(to bottom, rgba(${rgb},1) 0%, rgba(${rgb},0.84) 35%, rgba(${rgb},0.5) 65%, rgba(${rgb},0.16) 85%, rgba(${rgb},0) 100%)`;
  const touch = passThrough ? 'box-none' : undefined;
  return (
    <View style={[styles.container, { paddingBottom }, containerStyle]} pointerEvents={touch} onLayout={(e) => onHeightChange?.(e.nativeEvent.layout.height)}>
      {background ?? (fade ? <View pointerEvents="none" style={[styles.fade, { experimental_backgroundImage: image }]} /> : null)}
      <View style={{ paddingTop: top }} pointerEvents={touch}>
        <View style={[styles.row, { height: rowHeight, marginTop: contentTop }]} pointerEvents={touch}>
          {titleSlot ? (
            <View style={styles.titleSlot} pointerEvents="box-none">
              {titleSlot}
            </View>
          ) : title ? (
            <Text style={[styles.title, { color: theme.foreground, paddingHorizontal: titleInset }]} numberOfLines={1}>
              {title}
            </Text>
          ) : null}
          {/* the left slot gives way to the right one: a long name shrinks, and keeps 8pt clear of it */}
          <View style={styles.left} pointerEvents={touch}>
            {left}
          </View>
          <View style={styles.right} pointerEvents={touch}>
            {right}
          </View>
        </View>
        {bottom}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  fade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: -FADE_EXTRA },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  title: { position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: '600' },
  titleSlot: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  left: { flexShrink: 1, marginRight: 8, flexDirection: 'row', alignItems: 'center' },
  right: { flexShrink: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
});
