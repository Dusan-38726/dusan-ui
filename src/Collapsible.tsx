import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

// A part that opens and shuts by sliding (shadcn/ui's Collapsible). The caller decides when: pass `open`. The
// content is always built, so its height is known and the slide is smooth. 250ms, on the UI thread.
export function Collapsible({ open, children }: { open: boolean; children: ReactNode }) {
  const [contentHeight, setContentHeight] = useState(0);
  const progress = useSharedValue(open ? 1 : 0);
  useEffect(() => {
    progress.value = withTiming(open ? 1 : 0, { duration: 250, easing: Easing.inOut(Easing.ease) });
  }, [open, progress]);
  const style = useAnimatedStyle(() => ({ height: progress.value * contentHeight }));
  return (
    <Animated.View style={[styles.clip, style]}>
      <View onLayout={(e) => setContentHeight(e.nativeEvent.layout.height)}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
});
