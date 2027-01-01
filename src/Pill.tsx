import { createContext, useContext, type ComponentRef, type ReactNode, type Ref } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type TextProps, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A filter pill: a filter, a chip, or a dropdown showing its choice. (Buttons that do something are
// Button.) What tapping it does is up to the caller. `active` (the chosen filter) fills it with the
// theme's active color.
// `children`: a string is the pill's text (with `name`, a regular-weight word before it: "Singer: " then
// "Kaca" in semibold). Anything else (a text plus a chevron) is drawn as given, with FilterPillText for
// the text so it takes the right color.
// It is one size: a 31pt pill with 14pt text. (The Mixer's 40pt rows are a different object, not a bigger pill.)
// `full` stretches its content across its row, text left and anything after it (a chevron) at the right.
// `expanded` is for a pill that opens or folds something (true when it is open): a screen reader says so. Leave it out for any other pill.
const PillContext = createContext({ active: false });

export function FilterPill({
  children,
  name,
  active = false,
  disabled,
  full,
  expanded,
  onPress,
  style,
  ref,
}: {
  children: ReactNode;
  name?: string;
  active?: boolean;
  disabled?: boolean;
  full?: boolean;
  expanded?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<ComponentRef<typeof Pressable>>;
}) {
  const theme = useTheme();
  return (
    <PillContext.Provider value={{ active }}>
      <Pressable
        ref={ref}
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled, expanded }}
        aria-expanded={expanded}
        style={({ pressed }) => [
          styles.pill,
          styles.compact,
          { backgroundColor: active ? theme.primary : theme.secondary },
          full && styles.full,
          disabled && styles.disabled,
          pressed && styles.pressed,
          style,
        ]}
      >
        {typeof children === 'string' ? (
          <FilterPillText>
            {name ? <FilterPillLabel>{name}</FilterPillLabel> : null}
            {children}
          </FilterPillText>
        ) : (
          children
        )}
      </Pressable>
    </PillContext.Provider>
  );
}

// The pill's text.
export function FilterPillText({ style, ...props }: TextProps) {
  const theme = useTheme();
  const { active } = useContext(PillContext);
  return (
    <Text
      {...props}
      style={[styles.text, { color: active ? theme.primaryForeground : theme.secondaryForeground }, style]}
    />
  );
}

// The regular-weight word before the value inside a FilterPillText.
export function FilterPillLabel({ children }: { children: ReactNode }) {
  return <Text style={styles.name}>{children}</Text>;
}

const styles = StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 999, borderCurve: 'continuous' },
  compact: { minHeight: 31, gap: 6, paddingVertical: 7, paddingHorizontal: 14 },
  full: { justifyContent: 'space-between' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  text: { fontSize: 14, fontWeight: '600' },
  name: { fontWeight: '400' },
});
