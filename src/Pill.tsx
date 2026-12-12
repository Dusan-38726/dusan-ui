import { createContext, useContext, type ComponentRef, type ReactNode, type Ref } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type TextProps, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A filter pill: a filter, a chip, or a dropdown showing its choice. (Buttons that do something are
// ActionButton.) What tapping it does is up to the caller. `active` (the chosen filter) fills it with the
// theme's active color.
// `children`: a string is the pill's text (with `name`, a regular-weight word before it: "Singer: " then
// "Kaca" in semibold). Anything else (a text plus a chevron) is drawn as given, with FilterPillText for
// the text so it takes the right color.
// `size`: 'compact' is a 31pt pill with 14pt text; 'control' is a 40pt pill with 16pt text.
// `full` stretches its content across its row, text left and anything after it (a chevron) at the right.
type PillState = { active: boolean; control: boolean };
const PillContext = createContext<PillState>({ active: false, control: false });

export function FilterPill({
  children,
  name,
  size = 'compact',
  active = false,
  disabled,
  full,
  onPress,
  style,
  ref,
}: {
  children: ReactNode;
  name?: string;
  size?: 'compact' | 'control';
  active?: boolean;
  disabled?: boolean;
  full?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<ComponentRef<typeof Pressable>>;
}) {
  const theme = useTheme();
  const control = size === 'control';
  return (
    <PillContext.Provider value={{ active, control }}>
      <Pressable
        ref={ref}
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        style={({ pressed }) => [
          styles.pill,
          control ? styles.control : styles.compact,
          { backgroundColor: active ? theme.pillActive : theme.pill },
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
  const { active, control } = useContext(PillContext);
  return (
    <Text
      {...props}
      style={[control ? styles.textControl : styles.textCompact, { color: active ? theme.pillActiveText : theme.pillText }, style]}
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
  control: { height: 40, gap: 6, paddingHorizontal: 16 },
  full: { justifyContent: 'space-between' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  textCompact: { fontSize: 14, fontWeight: '600' },
  textControl: { fontSize: 16, fontWeight: '600' },
  name: { fontWeight: '400' },
});
