import type { ReactNode } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { glass, size } from './tokens';

// Frosted glass: the content scrolling under it shows through, blurred, under a thin see-through tint,
// with a soft shadow lifting it off busy content. `style` gives the shape (size, corners, padding).
// The shadow sits on its own view: the blur has to clip to the shape, which would clip a shadow on the
// same view.
// `scheme`: dark (the default) or light. `tint`: a colored glass instead of the slate one (a red lock).
export function Glass({
  style,
  children,
  scheme = 'dark',
  tint,
}: {
  style: ViewStyle;
  children: ReactNode;
  scheme?: 'dark' | 'light';
  tint?: string;
}) {
  const dark = scheme === 'dark';
  return (
    <View
      style={[
        styles.shadow,
        { shadowOpacity: dark ? glass.shadow.opacity.dark : glass.shadow.opacity.light, borderRadius: style.borderRadius, borderCurve: 'continuous' },
      ]}
    >
      <BlurView
        intensity={glass.blur}
        tint={dark ? 'dark' : 'light'}
        style={[styles.glass, style, !dark && { borderColor: glass.lightEdge, borderWidth: StyleSheet.hairlineWidth }]}
      >
        {/* the tint is its own layer: the blur view sets its own background color, which would
            otherwise replace ours */}
        <View style={[styles.tint, { backgroundColor: tint ?? (dark ? glass.tint.dark : glass.tint.light) }]} pointerEvents="none" />
        {children}
      </BlurView>
    </View>
  );
}

// A round glass button's shape.
export const GLASS_CIRCLE: ViewStyle = {
  width: size.control,
  height: size.control,
  borderRadius: size.control / 2,
  borderCurve: 'continuous',
  alignItems: 'center',
  justifyContent: 'center',
};

const styles = StyleSheet.create({
  shadow: { shadowColor: glass.shadow.color, shadowRadius: glass.shadow.radius, shadowOffset: { width: 0, height: glass.shadow.offsetY }, elevation: 6 },
  glass: { overflow: 'hidden' },
  // On a phone the tint is the first child, so what it holds is drawn over it. A browser paints a positioned layer over
  // anything that is not positioned (a bare icon), which washed the icon out under the tint, so there it goes behind.
  tint: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, ...Platform.select({ web: { zIndex: -1 } }) },
});
