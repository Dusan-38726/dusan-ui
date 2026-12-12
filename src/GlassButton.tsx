import type { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { Glass, GLASS_CIRCLE } from './Glass';

// A round glass button holding an icon (pass an `Icon` as the child). Fades to 70% while pressed and
// reaches 8pt past its edge for a thumb.
export function GlassButton({
  children,
  label,
  onPress,
  scheme,
  tint,
}: {
  children: ReactNode;
  label: string;
  onPress: () => void;
  scheme?: 'dark' | 'light';
  tint?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => pressed && { opacity: 0.7 }}
    >
      <Glass style={GLASS_CIRCLE} scheme={scheme} tint={tint}>
        {children}
      </Glass>
    </Pressable>
  );
}
