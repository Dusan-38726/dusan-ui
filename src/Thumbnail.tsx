import type { ReactNode } from 'react';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { parts } from './tokens';
import { useTheme } from './theme';

// A small picture with rounded corners (song artwork, an event photo, a poster). A gray box shows while there is
// no picture; give `placeholder` (an icon) to draw something in it. `size` makes it a square of that size; leave
// it out and the thumbnail takes the width it is given, at `aspectRatio` (16 / 9 for a band photo).
export function Thumbnail({
  uri,
  size,
  aspectRatio,
  placeholder,
  style,
}: {
  uri?: string | null;
  size?: number;
  aspectRatio?: number;
  placeholder?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const box: ViewStyle = size ? { width: size, height: size } : { width: '100%', aspectRatio: aspectRatio ?? 1 };
  return (
    <View style={[styles.box, box, { backgroundColor: theme.secondary }, style]}>
      {uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="cover" /> : placeholder}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: parts.thumbnailRadius, borderCurve: 'continuous', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
});
