import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { X } from 'lucide-react-native';
import { Icon } from './Icon';
import { Separator } from './Separator';
import { Text } from './Text';
import { useTheme } from './theme';
import { fullScreenDialog as tokens, type as typeScale } from './tokens';

// A dialog that fills the whole screen and slides up over it, for work too big for a drawer (an email
// to read and edit before it goes out). shadcn/ui's Dialog drawn full screen. Put `FullScreenDialogHeader`
// at the top, anything in the middle (give it `flex: 1` to take the room that is left), and
// `FullScreenDialogFooter` at the bottom. It is drawn in the card color and lifted above the keyboard.
// `topInset` and `bottomInset` are the safe-area insets; an app passes its own. `presentation`: 'modal' (the
// default) slides it up in its own layer; 'inline' draws it over the box it is in, as `Dialog` does.
export function FullScreenDialog({
  visible,
  onClose,
  topInset = 0,
  bottomInset = 0,
  presentation = 'modal',
  children,
  style,
}: {
  visible: boolean;
  onClose: () => void;
  topInset?: number;
  bottomInset?: number;
  presentation?: 'modal' | 'inline';
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const screen = (
    <View style={[styles.screen, { backgroundColor: theme.card, paddingTop: topInset, paddingBottom: bottomInset }, style]}>
      {children}
    </View>
  );
  if (presentation === 'inline') return visible ? <View style={StyleSheet.absoluteFill}>{screen}</View> : null;
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {screen}
      </KeyboardAvoidingView>
    </Modal>
  );
}

// The top: a title at the left and, at the right, a close mark (`onClose`) or anything of your own
// (`right`). Give `left` for something before the title, such as a Cancel.
export function FullScreenDialogHeader({
  title,
  onClose,
  left,
  right,
  closeDisabled,
}: {
  title: string;
  onClose?: () => void;
  left?: ReactNode;
  right?: ReactNode;
  closeDisabled?: boolean;
}) {
  const theme = useTheme();
  return (
    <View style={styles.header}>
      {left}
      <Text style={[left ? typeScale.strong : typeScale.title, { color: theme.foreground }, !left && { flex: 1 }]}>{title}</Text>
      {right}
      {onClose ? (
        <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel="Close" disabled={closeDisabled}>
          <Icon as={X} size={tokens.closeSize} color={theme.foreground} />
        </Pressable>
      ) : null}
    </View>
  );
}

// The foot: a faint line above it and 16pt from the content to every edge, for the buttons.
export function FullScreenDialogFooter({ children }: { children: ReactNode }) {
  return (
    <>
      <Separator soft />
      <View style={{ padding: tokens.footerPad }}>{children}</View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: tokens.headerPadX,
    paddingVertical: tokens.headerPadY,
  },
});
