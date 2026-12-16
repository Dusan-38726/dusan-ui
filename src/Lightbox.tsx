import { useState, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { X } from 'lucide-react-native';
import { Icon } from './Icon';
import { lightbox as tokens } from './tokens';

// A full-screen look at one thing (a poster, a band photo, a QR code) over a near-black background, shown
// in its own layer above everything. A tap anywhere, or the X, closes it. shadcn/ui has no counterpart;
// `Lightbox` is the usual name for it.
//
// `children` is a function that receives the biggest box that fits (`width`, `height`), so the thing it draws
// fits however the screen is shown. `topInset` and `bottomInset` are the safe-area insets of the screen; an
// app passes its own, as the package does not depend on a safe-area library. `presentation`: 'modal' (the
// default) shows it in its own layer above everything; 'inline' draws it over the box it is in, as `Dialog` does.
export function Lightbox({
  visible,
  onClose,
  topInset = 0,
  bottomInset = 0,
  presentation = 'modal',
  children,
}: {
  visible: boolean;
  onClose: () => void;
  topInset?: number;
  bottomInset?: number;
  presentation?: 'modal' | 'inline';
  children: (area: { width: number; height: number }) => ReactNode;
}) {
  // The size of the screen as laid out, so the picture fits however the page is shown.
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const area = size
    ? {
        width: Math.min(size.width, tokens.maxWidth) - tokens.margin * 2,
        height: size.height - topInset - bottomInset - tokens.margin * 2 - 48,
      }
    : null;

  const body = (
    <Pressable
        style={[styles.overlay, { backgroundColor: `rgba(0,0,0,${tokens.scrim})` }]}
        onPress={onClose}
        accessibilityLabel="Close"
        onLayout={(e) => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}
      >
        <View style={[styles.close, { top: topInset + tokens.closeTop, right: tokens.closeRight }]} pointerEvents="none">
          <Icon as={X} size={tokens.closeSize} color="#ffffff" />
        </View>
        {area ? <View style={{ marginTop: tokens.margin }}>{children(area)}</View> : null}
      </Pressable>
  );
  if (presentation === 'inline') return visible ? <View style={StyleSheet.absoluteFill}>{body}</View> : null;
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      {body}
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  close: { position: 'absolute' },
});
