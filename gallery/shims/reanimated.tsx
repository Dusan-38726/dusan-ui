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
  return { ...fn(), transitionProperty: 'left,width,transform,opacity,color', transitionDuration: '220ms', transitionTimingFunction: 'ease-in-out' } as unknown as T;
}
export const Extrapolation = { CLAMP: 'clamp' };
// Linear, as on a phone, with the end values held (the gallery only ever clamps).
export function interpolate(x: number, input: number[], output: number[]) {
  if (input.length === 0) return 0;
  if (x <= input[0]) return output[0];
  for (let i = 1; i < input.length; i++) {
    if (x <= input[i]) return output[i - 1] + ((x - input[i - 1]) / (input[i] - input[i - 1])) * (output[i] - output[i - 1]);
  }
  return output[output.length - 1];
}
const channels = (hex: string) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
export function interpolateColor(x: number, input: number[], output: string[]) {
  const a = channels(output[0]);
  const b = channels(output[1]);
  const t = Math.min(1, Math.max(0, (x - input[0]) / (input[1] - input[0])));
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
}
export type SharedValue<T> = { value: T };
export default { View: RNAnimated.View, Text: RNAnimated.Text };
