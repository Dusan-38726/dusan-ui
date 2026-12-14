import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { useTheme } from './theme';
import { dialog as tokens, scrim } from './tokens';
import { Button } from './Button';

// A question or a short form in the middle of the screen over a dimmed one. Named after shadcn/ui's
// Dialog, with DialogTitle, DialogDescription and DialogFooter, and AlertDialog for a question with
// choices. The surface is solid, in the card color.
//
// `onClose` is what a tap on the dimmed part does, and the back button on Android: it should do what
// Cancel does. Give `dismissible={false}` for a dialog that must not close that way, such as one that
// needs a typed confirmation or is busy. `presentation`: 'modal' (the default) shows it in its own
// layer above everything; 'inline' draws it over the screen it is in, for an app that keeps its own
// stack of messages.
export function Dialog({
  visible = true,
  onClose,
  dismissible = true,
  presentation = 'modal',
  bottomInset = 0,
  children,
  style,
}: {
  visible?: boolean;
  onClose?: () => void;
  dismissible?: boolean;
  presentation?: 'modal' | 'inline';
  // inline only: room kept clear along the bottom, such as for an on-screen keyboard
  bottomInset?: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const fade = useRef(new Animated.Value(presentation === 'inline' ? 0 : 1)).current;
  useEffect(() => {
    if (presentation !== 'inline') return;
    Animated.timing(fade, { toValue: visible ? 1 : 0, duration: tokens.fadeMs, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  }, [visible, presentation, fade]);

  const Avoiding = presentation === 'modal' ? KeyboardAvoidingView : View;
  const body = (
    <Avoiding
      style={[styles.overlay, presentation === 'inline' && { paddingBottom: bottomInset }]}
      {...(presentation === 'modal' ? { behavior: Platform.OS === 'ios' ? ('padding' as const) : undefined } : {})}
      pointerEvents="box-none"
    >
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: `rgba(0,0,0,${scrim})` }]}
        onPress={dismissible ? onClose : undefined}
        accessibilityLabel={dismissible ? 'Close' : undefined}
      />
      <View style={[styles.surface, { backgroundColor: theme.card }, style]}>{children}</View>
    </Avoiding>
  );
  if (presentation === 'inline') {
    if (!visible) return null;
    return <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade }]}>{body}</Animated.View>;
  }
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={dismissible ? onClose : undefined}>
      {body}
    </Modal>
  );
}

export function DialogTitle({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const theme = useTheme();
  return <Text style={[styles.title, { color: theme.foreground }, style]}>{children}</Text>;
}

export function DialogDescription({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const theme = useTheme();
  return <Text style={[styles.description, { color: theme.mutedForeground }, style]}>{children}</Text>;
}

// The buttons at the foot. Two short choices sit in a row; three or more, or long labels, stack. Put
// the destructive choice last, so it is on the right in a row.
export function DialogFooter({ children, stacked }: { children: ReactNode; stacked?: boolean }) {
  return <View style={[styles.footer, stacked ? styles.stacked : styles.row]}>{children}</View>;
}

export type AlertChoice = { label: string; onPress: () => void; variant?: 'secondary' | 'destructive' | 'default'; disabled?: boolean };

// A question with choices: a title, a description and the choices as 48pt buttons, laid out by how many
// there are and how long their labels are.
export function AlertDialog({
  visible = true,
  title,
  description,
  choices,
  onClose,
  dismissible,
  presentation,
  icon,
  children,
}: {
  visible?: boolean;
  icon?: ReactNode;
  title: string;
  description?: string;
  choices: AlertChoice[];
  onClose?: () => void;
  dismissible?: boolean;
  presentation?: 'modal' | 'inline';
  // anything between the description and the choices, such as a text field
  children?: ReactNode;
}) {
  const stacked = choices.length > 2 || choices.reduce((n, c) => n + c.label.length, 0) > 20;
  return (
    <Dialog visible={visible} onClose={onClose} dismissible={dismissible} presentation={presentation}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <DialogTitle>{title}</DialogTitle>
      {description ? <DialogDescription>{description}</DialogDescription> : null}
      {children}
      <DialogFooter stacked={stacked}>
        {choices.map((c) => (
          <Button key={c.label} label={c.label} variant={c.variant ?? 'secondary'} disabled={c.disabled} onPress={c.onPress} style={stacked ? undefined : { flex: 1 }} full={stacked} />
        ))}
      </DialogFooter>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', paddingHorizontal: tokens.margin },
  surface: { width: '100%', maxWidth: tokens.maxWidth, borderRadius: tokens.radius, borderCurve: 'continuous', padding: tokens.padding },
  icon: { marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '600' },
  description: { fontSize: 14, lineHeight: 20, marginTop: 8 },
  footer: { marginTop: 20, gap: 12 },
  row: { flexDirection: 'row' },
  stacked: { flexDirection: 'column' },
});
