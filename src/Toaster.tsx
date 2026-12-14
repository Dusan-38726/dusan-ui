import { useState, useSyncExternalStore } from 'react';
import { Toast, type ToastProps } from './Toast';

// One toast at a time, from anywhere in an app: call `toast({ title, description, tone, action, onClose })`;
// `<Toaster />` sits once at the root of the app (inside its theme, over everything else) and shows it.
// A new toast replaces the one on screen. `dismissToast()` puts the current one away. `onClose` is told when
// a toast goes, however (timed out, tapped, its action, replaced, or dismissed).
// `position` and `offset` are the app's: see Toast.
export type ToastOptions = Pick<ToastProps, 'title' | 'description' | 'tone' | 'icon' | 'action' | 'duration' | 'onClose'>;
type Shown = ToastOptions & { id: number };

let current: Shown | null = null;
let nextId = 1;
const listeners = new Set<() => void>();
const set = (next: Shown | null) => {
  const was = current;
  current = next;
  if (was && was !== next) was.onClose?.();
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const get = () => current;

export const toast = (options: ToastOptions) => set({ ...options, id: nextId++ });
export const dismissToast = () => set(null);

export function Toaster({ position, offset }: { position?: ToastProps['position']; offset?: number }) {
  const now = useSyncExternalStore(subscribe, get, get);
  // the toast on screen, kept while it slides away after `current` is gone
  const [shown, setShown] = useState<Shown | null>(null);
  if (now && now !== shown) setShown(now);
  if (!shown) return null;
  const { id, onClose: _told, ...props } = shown;
  return (
    <Toast
      key={id}
      {...props}
      position={position}
      offset={offset}
      open={now?.id === id}
      onClose={() => {
        if (current?.id === id) set(null);
      }}
      onExited={() => setShown((s) => (s?.id === id ? null : s))}
    />
  );
}
