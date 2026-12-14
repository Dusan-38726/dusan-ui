// The gallery runs in a browser, where Reanimated's phone machinery isn't needed: this stand-in has the
// few pieces Tabs uses. A shared value is plain state, and the slide is a CSS transition.
import { useState } from 'react';
import { Animated as RNAnimated } from 'react-native';

export const Easing = { inOut: (f: unknown) => f, ease: 'ease' };
export const withTiming = <T,>(to: T) => to;
export function useSharedValue<T>(initial: T) {
  const [v, set] = useState(initial);
  return {
    get value() {
      return v;
    },
    set value(next: T) {
      set(next);
    },
  };
}
export function useAnimatedStyle<T extends object>(fn: () => T) {
  return { ...fn(), transitionProperty: 'left,width', transitionDuration: '220ms', transitionTimingFunction: 'ease-in-out' } as unknown as T;
}
export default { View: RNAnimated.View };
