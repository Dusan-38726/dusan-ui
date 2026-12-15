// The gallery runs in a browser, where Reanimated's phone machinery isn't needed: this stand-in has the
// few pieces Tabs uses. A shared value is plain state, and the slide is a CSS transition.
import { useRef, useState } from 'react';
import { Animated as RNAnimated } from 'react-native';

export const Easing = { inOut: (f: unknown) => f, out: (f: unknown) => f, in: (f: unknown) => f, cubic: 'cubic', ease: 'ease' };
export const withTiming = <T,>(to: T) => to;
export function useSharedValue<T>(initial: T) {
  // One object for the life of the component, as on a phone: code that keeps it (a drag) sees later values.
  const [, redraw] = useState(0);
  const box = useRef<{ value: T } | null>(null);
  if (!box.current) {
    let v = initial;
    box.current = {
      get value() {
        return v;
      },
      set value(next: T) {
        v = next;
        redraw((n) => n + 1);
      },
    };
  }
  return box.current;
}
export function useAnimatedStyle<T extends object>(fn: () => T) {
  return { ...fn(), transitionProperty: 'left,width,transform,opacity', transitionDuration: '220ms', transitionTimingFunction: 'ease-in-out' } as unknown as T;
}
export default { View: RNAnimated.View };
